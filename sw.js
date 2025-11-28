/* =====================================================
   SERVICE WORKER - TripPlan
   PWA Offline Support (Hipótese 3)
   ===================================================== */

const CACHE_NAME = 'tripplan-v1.0.0';
const STATIC_CACHE = 'tripplan-static-v1';
const DYNAMIC_CACHE = 'tripplan-dynamic-v1';
const DATA_CACHE = 'tripplan-data-v1';

// Recursos estáticos para cache
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/manifest.json',
    '/styles/variables.css',
    '/styles/main.css',
    '/styles/components.css',
    '/styles/dashboard.css',
    '/styles/planning.css',
    '/styles/group.css',
    '/styles/timeline.css',
    '/styles/offline.css',
    '/styles/feedback.css',
    '/js/utils/constants.js',
    '/js/utils/helpers.js',
    '/js/utils/storage.js',
    '/js/utils/api.js',
    '/js/components/toast.js',
    '/js/components/modal.js',
    '/js/components/timer.js',
    '/js/pages/dashboard.js',
    '/js/pages/planning.js',
    '/js/pages/group.js',
    '/js/pages/timeline.js',
    '/js/pages/itinerary.js',
    '/js/pages/offline.js',
    '/js/pages/feedback.js',
    '/js/app.js'
];

// URLs de API para cache dinâmico
const API_PATTERNS = [
    /\/api\//
];

// Fallback para páginas offline
const OFFLINE_FALLBACK = '/index.html';

/* =====================================================
   INSTALAÇÃO
   ===================================================== */

self.addEventListener('install', (event) => {
    console.log('[ServiceWorker] Instalando...');

    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then((cache) => {
                console.log('[ServiceWorker] Cacheando recursos estáticos');
                return cache.addAll(STATIC_ASSETS);
            })
            .then(() => {
                console.log('[ServiceWorker] Instalação concluída');
                return self.skipWaiting();
            })
            .catch((error) => {
                console.error('[ServiceWorker] Erro na instalação:', error);
            })
    );
});

/* =====================================================
   ATIVAÇÃO
   ===================================================== */

self.addEventListener('activate', (event) => {
    console.log('[ServiceWorker] Ativando...');

    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames
                        .filter((name) => {
                            // Remove caches antigos
                            return name.startsWith('tripplan-') && 
                                   name !== STATIC_CACHE && 
                                   name !== DYNAMIC_CACHE && 
                                   name !== DATA_CACHE;
                        })
                        .map((name) => {
                            console.log('[ServiceWorker] Removendo cache antigo:', name);
                            return caches.delete(name);
                        })
                );
            })
            .then(() => {
                console.log('[ServiceWorker] Ativação concluída');
                return self.clients.claim();
            })
    );
});

/* =====================================================
   FETCH - Interceptação de requisições
   ===================================================== */

self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Ignora requisições que não são GET
    if (request.method !== 'GET') {
        return;
    }

    // Ignora requisições para outros domínios
    if (url.origin !== location.origin) {
        return;
    }

    // Estratégia baseada no tipo de recurso
    if (isStaticAsset(request.url)) {
        // Cache First para assets estáticos
        event.respondWith(cacheFirst(request, STATIC_CACHE));
    } else if (isAPIRequest(request.url)) {
        // Network First para API
        event.respondWith(networkFirst(request, DATA_CACHE));
    } else {
        // Stale While Revalidate para outros recursos
        event.respondWith(staleWhileRevalidate(request, DYNAMIC_CACHE));
    }
});

/* =====================================================
   ESTRATÉGIAS DE CACHE
   ===================================================== */

/**
 * Cache First - Tenta cache primeiro, depois rede
 */
async function cacheFirst(request, cacheName) {
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
        return cachedResponse;
    }

    try {
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            const cache = await caches.open(cacheName);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        console.error('[ServiceWorker] Cache First falhou:', error);
        return caches.match(OFFLINE_FALLBACK);
    }
}

/**
 * Network First - Tenta rede primeiro, depois cache
 */
async function networkFirst(request, cacheName) {
    try {
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            const cache = await caches.open(cacheName);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        console.log('[ServiceWorker] Rede falhou, buscando cache:', request.url);
        const cachedResponse = await caches.match(request);
        
        if (cachedResponse) {
            return cachedResponse;
        }

        // Retorna resposta offline para requisições de página
        if (request.headers.get('Accept').includes('text/html')) {
            return caches.match(OFFLINE_FALLBACK);
        }

        // Retorna resposta de erro para API
        return new Response(
            JSON.stringify({ 
                error: 'offline', 
                message: 'Você está offline. Os dados serão sincronizados quando a conexão for restaurada.' 
            }),
            { 
                status: 503,
                headers: { 'Content-Type': 'application/json' }
            }
        );
    }
}

/**
 * Stale While Revalidate - Retorna cache e atualiza em background
 */
async function staleWhileRevalidate(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cachedResponse = await cache.match(request);

    const fetchPromise = fetch(request)
        .then((networkResponse) => {
            if (networkResponse.ok) {
                cache.put(request, networkResponse.clone());
            }
            return networkResponse;
        })
        .catch(() => cachedResponse);

    return cachedResponse || fetchPromise;
}

/* =====================================================
   HELPERS
   ===================================================== */

/**
 * Verifica se é um asset estático
 */
function isStaticAsset(url) {
    const staticExtensions = ['.css', '.js', '.woff', '.woff2', '.ttf', '.eot', '.svg', '.png', '.jpg', '.jpeg', '.gif', '.ico', '.webp'];
    return staticExtensions.some(ext => url.includes(ext));
}

/**
 * Verifica se é uma requisição de API
 */
function isAPIRequest(url) {
    return API_PATTERNS.some(pattern => pattern.test(url));
}

/* =====================================================
   BACKGROUND SYNC
   ===================================================== */

self.addEventListener('sync', (event) => {
    console.log('[ServiceWorker] Background sync:', event.tag);

    if (event.tag === 'sync-trips') {
        event.waitUntil(syncTrips());
    }

    if (event.tag === 'sync-feedback') {
        event.waitUntil(syncFeedback());
    }
});

/**
 * Sincroniza viagens pendentes
 */
async function syncTrips() {
    try {
        // Obtém dados pendentes do IndexedDB
        const pendingData = await getPendingFromIndexedDB('pending-trips');
        
        for (const trip of pendingData) {
            await fetch('/api/trips', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(trip)
            });
            
            await removePendingFromIndexedDB('pending-trips', trip.id);
        }

        // Notifica clientes sobre sincronização
        self.clients.matchAll().then(clients => {
            clients.forEach(client => {
                client.postMessage({
                    type: 'SYNC_COMPLETE',
                    data: { syncType: 'trips' }
                });
            });
        });
    } catch (error) {
        console.error('[ServiceWorker] Erro ao sincronizar viagens:', error);
        throw error; // Retry sync
    }
}

/**
 * Sincroniza feedbacks pendentes
 */
async function syncFeedback() {
    try {
        const pendingFeedback = await getPendingFromIndexedDB('pending-feedback');
        
        for (const feedback of pendingFeedback) {
            await fetch('/api/feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(feedback)
            });
            
            await removePendingFromIndexedDB('pending-feedback', feedback.id);
        }

        self.clients.matchAll().then(clients => {
            clients.forEach(client => {
                client.postMessage({
                    type: 'SYNC_COMPLETE',
                    data: { syncType: 'feedback' }
                });
            });
        });
    } catch (error) {
        console.error('[ServiceWorker] Erro ao sincronizar feedback:', error);
        throw error;
    }
}

/* =====================================================
   INDEXEDDB HELPERS
   ===================================================== */

/**
 * Obtém dados pendentes do IndexedDB
 */
function getPendingFromIndexedDB(storeName) {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('tripplan-offline', 1);
        
        request.onerror = () => reject(request.error);
        
        request.onsuccess = () => {
            const db = request.result;
            
            if (!db.objectStoreNames.contains(storeName)) {
                resolve([]);
                return;
            }
            
            const transaction = db.transaction(storeName, 'readonly');
            const store = transaction.objectStore(storeName);
            const getAll = store.getAll();
            
            getAll.onsuccess = () => resolve(getAll.result);
            getAll.onerror = () => reject(getAll.error);
        };

        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains('pending-trips')) {
                db.createObjectStore('pending-trips', { keyPath: 'id' });
            }
            if (!db.objectStoreNames.contains('pending-feedback')) {
                db.createObjectStore('pending-feedback', { keyPath: 'id' });
            }
        };
    });
}

/**
 * Remove item pendente do IndexedDB
 */
function removePendingFromIndexedDB(storeName, id) {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('tripplan-offline', 1);
        
        request.onerror = () => reject(request.error);
        
        request.onsuccess = () => {
            const db = request.result;
            const transaction = db.transaction(storeName, 'readwrite');
            const store = transaction.objectStore(storeName);
            const deleteRequest = store.delete(id);
            
            deleteRequest.onsuccess = () => resolve();
            deleteRequest.onerror = () => reject(deleteRequest.error);
        };
    });
}

/* =====================================================
   PUSH NOTIFICATIONS
   ===================================================== */

self.addEventListener('push', (event) => {
    console.log('[ServiceWorker] Push recebido');

    let data = { title: 'TripPlan', body: 'Você tem uma nova notificação' };
    
    if (event.data) {
        try {
            data = event.data.json();
        } catch (e) {
            data.body = event.data.text();
        }
    }

    const options = {
        body: data.body,
        icon: '/icons/icon-192x192.png',
        badge: '/icons/badge-72x72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: data.id || '1'
        },
        actions: [
            { action: 'view', title: 'Ver', icon: '/icons/check.png' },
            { action: 'close', title: 'Fechar', icon: '/icons/close.png' }
        ]
    };

    event.waitUntil(
        self.registration.showNotification(data.title, options)
    );
});

self.addEventListener('notificationclick', (event) => {
    console.log('[ServiceWorker] Notificação clicada');
    event.notification.close();

    if (event.action === 'view') {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

/* =====================================================
   MENSAGENS DO CLIENTE
   ===================================================== */

self.addEventListener('message', (event) => {
    console.log('[ServiceWorker] Mensagem recebida:', event.data);

    switch (event.data.type) {
        case 'SKIP_WAITING':
            self.skipWaiting();
            break;
            
        case 'CACHE_URLS':
            event.waitUntil(
                caches.open(DYNAMIC_CACHE).then(cache => {
                    return cache.addAll(event.data.urls);
                })
            );
            break;
            
        case 'CLEAR_CACHE':
            event.waitUntil(
                caches.keys().then(names => {
                    return Promise.all(
                        names.map(name => caches.delete(name))
                    );
                })
            );
            break;
            
        case 'GET_CACHE_STATUS':
            event.waitUntil(
                getCacheStatus().then(status => {
                    event.ports[0].postMessage(status);
                })
            );
            break;
    }
});

/**
 * Obtém status do cache
 */
async function getCacheStatus() {
    const cacheNames = await caches.keys();
    const status = {};

    for (const name of cacheNames) {
        const cache = await caches.open(name);
        const keys = await cache.keys();
        status[name] = keys.length;
    }

    return {
        caches: status,
        totalItems: Object.values(status).reduce((a, b) => a + b, 0)
    };
}

console.log('[ServiceWorker] Carregado');
