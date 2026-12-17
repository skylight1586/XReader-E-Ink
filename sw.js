/**
 * Service Worker cho xReader E-Ink (PWA)
 * - Hỗ trợ cài đặt ứng dụng chuẩn PWA trên Android, Desktop & iOS
 * - Cho phép mở ứng dụng và đọc sách ngay cả khi mất mạng (Offline)
 * - Tự động phát hiện phiên bản mới khi bạn cập nhật trên GitHub/Vercel
 * - Bỏ qua cache cho các API động (Google Drive, OpenAI, ElevenLabs, FPT.AI)
 */

const CACHE_VERSION = 'xreader-eink-v1.5.5';

const CORE_ASSETS = [
    '/',
    '/xreader-eink.html',
    '/manifest.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then((cache) => cache.addAll(CORE_ASSETS))
            .catch((err) => console.warn('[SW] Không thể precache:', err))
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) =>
            Promise.all(
                cacheNames
                    .filter((name) => name !== CACHE_VERSION)
                    .map((oldName) => caches.delete(oldName))
            )
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

    // Không lưu đệm các API động (Google Drive, AI TTS) để dữ liệu luôn mới nhất
    const isDynamicApi = (url.hostname.includes('googleapis.com') && !url.hostname.startsWith('fonts.'))
        || url.hostname.includes('api.openai.com')
        || url.hostname.includes('api.elevenlabs.io')
        || url.hostname.includes('api.fpt.ai');
    if (isDynamicApi) return;

    // Ưu tiên mạng cho trang chính để luôn nhận bản cập nhật mới nhất, mất mạng thì dùng cache
    if (req.mode === 'navigate' || url.origin === self.location.origin) {
        event.respondWith(
            fetch(req)
                .then((networkRes) => {
                    if (networkRes && networkRes.status === 200) {
                        const resClone = networkRes.clone();
                        caches.open(CACHE_VERSION).then((cache) => cache.put(req, resClone));
                    }
                    return networkRes;
                })
                .catch(() =>
                    caches.match(req).then((cached) => cached || caches.match('/xreader-eink.html') || caches.match('/'))
                )
        );
        return;
    }

    // Các tài nguyên ngoài (CDN, Fonts): ưu tiên cache để mở nhanh, đồng thời cập nhật nền
    event.respondWith(
        caches.match(req).then((cachedRes) => {
            const fetchPromise = fetch(req)
                .then((networkRes) => {
                    if (networkRes && (networkRes.status === 200 || networkRes.type === 'opaque')) {
                        const resClone = networkRes.clone();
                        caches.open(CACHE_VERSION).then((cache) => cache.put(req, resClone));
                    }
                    return networkRes;
                })
                .catch(() => cachedRes);

            return cachedRes || fetchPromise;
        })
    );
});