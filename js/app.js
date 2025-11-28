/* =====================================================
   APP.JS - TripPlan
   Aplicação principal - Roteamento e inicialização
   ===================================================== */

/**
 * Aplicação principal do TripPlan
 */
const App = {
    currentPage: 'dashboard',
    isInitialized: false,
    isOnline: navigator.onLine,

    /**
     * Inicializa a aplicação
     */
    async init() {
        console.log('[TripPlan] Inicializando aplicação...');

        try {
            // Registra Service Worker (não bloqueia se falhar)
            this.registerServiceWorker().catch(err => console.warn('SW falhou:', err));

            // Inicializa componentes globais
            this.initComponents();

            // Configura roteamento
            this.setupRouter();

            // Configura listeners de conectividade
            this.setupConnectivityListeners();

            // Configura listener de mensagens do Service Worker
            this.setupServiceWorkerMessages();

            // Carrega página inicial
            this.handleRoute();

            // Marca como inicializado
            this.isInitialized = true;

            console.log('[TripPlan] Aplicação inicializada!');
        } catch (error) {
            console.error('[TripPlan] Erro na inicialização:', error);
        } finally {
            // Sempre esconde tela de loading
            this.hideLoadingScreen();
        }
    },

    /**
     * Registra o Service Worker
     */
    async registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('/sw.js');
                console.log('[TripPlan] Service Worker registrado:', registration.scope);

                // Verifica atualizações
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            this.showUpdateNotification();
                        }
                    });
                });

            } catch (error) {
                console.error('[TripPlan] Erro ao registrar Service Worker:', error);
            }
        }
    },

    /**
     * Esconde a tela de loading
     */
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 300);
        }
    },

    /**
     * Mostra notificação de atualização
     */
    showUpdateNotification() {
        Toast.info(
            'Atualização Disponível',
            'Uma nova versão está disponível. Clique aqui para atualizar.',
            {
                duration: 0,
                onClick: () => {
                    if (navigator.serviceWorker.controller) {
                        navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
                    }
                    window.location.reload();
                }
            }
        );
    },

    /**
     * Inicializa componentes globais
     */
    initComponents() {
        // Toast já é auto-inicializado
        // Modal já é auto-inicializado
        
        // Inicializa indicador offline
        this.updateOfflineIndicator();
    },

    /**
     * Configura o roteador
     */
    setupRouter() {
        // Listener para mudanças de hash
        window.addEventListener('hashchange', () => this.handleRoute());

        // Listener para navegação
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.dataset.page;
                if (page) {
                    window.location.hash = `#${page}`;
                }
            });
        });
    },

    /**
     * Manipula mudanças de rota
     */
    handleRoute() {
        const hash = window.location.hash.slice(1) || 'dashboard';
        const validPages = ['dashboard', 'planning', 'group', 'timeline', 'itinerary', 'offline', 'feedback'];

        if (!validPages.includes(hash)) {
            window.location.hash = '#dashboard';
            return;
        }

        this.navigateTo(hash);
    },

    /**
     * Navega para uma página
     */
    navigateTo(pageName) {
        console.log(`[TripPlan] Navegando para: ${pageName}`);

        // Esconde todas as páginas
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Mostra página atual
        const targetPage = document.getElementById(`page-${pageName}`);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // Atualiza navegação
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.page === pageName) {
                item.classList.add('active');
            }
        });

        // Inicializa página
        this.initPage(pageName);

        // Atualiza página atual
        this.currentPage = pageName;

        // Scroll para o topo
        window.scrollTo(0, 0);

        // Analytics (mock)
        this.trackPageView(pageName);
    },

    /**
     * Inicializa a página correspondente
     */
    initPage(pageName) {
        switch (pageName) {
            case 'dashboard':
                if (window.DashboardPage) DashboardPage.init();
                break;
            case 'planning':
                if (window.PlanningPage) PlanningPage.init();
                break;
            case 'group':
                if (window.GroupPage) GroupPage.init();
                break;
            case 'timeline':
                if (window.TimelinePage) TimelinePage.init();
                break;
            case 'itinerary':
                if (window.ItineraryPage) ItineraryPage.init();
                break;
            case 'offline':
                if (window.OfflinePage) OfflinePage.init();
                break;
            case 'feedback':
                if (window.FeedbackPage) FeedbackPage.init();
                break;
        }
    },

    /**
     * Configura listeners de conectividade
     */
    setupConnectivityListeners() {
        window.addEventListener('online', () => {
            this.isOnline = true;
            this.updateOfflineIndicator();
            Toast.success('Conectado', 'Conexão com a internet restaurada!');
            
            // Sincroniza dados pendentes
            this.syncPendingData();
        });

        window.addEventListener('offline', () => {
            this.isOnline = false;
            this.updateOfflineIndicator();
            Toast.warning('Offline', 'Você está sem conexão. Seus dados serão salvos localmente.');
        });
    },

    /**
     * Atualiza indicador de offline
     */
    updateOfflineIndicator() {
        const indicator = document.getElementById('offline-indicator');
        
        if (indicator) {
            if (this.isOnline) {
                indicator.classList.remove('visible');
            } else {
                indicator.classList.add('visible');
            }
        }

        // Atualiza classe no body
        document.body.classList.toggle('is-offline', !this.isOnline);
    },

    /**
     * Sincroniza dados pendentes
     */
    async syncPendingData() {
        if ('serviceWorker' in navigator && 'sync' in window.registration) {
            try {
                await navigator.serviceWorker.ready;
                await navigator.serviceWorker.ready.then(reg => {
                    return reg.sync.register('sync-trips');
                });
                console.log('[TripPlan] Background sync registrado');
            } catch (error) {
                console.error('[TripPlan] Erro ao registrar sync:', error);
                // Fallback: sincroniza manualmente
                await API.syncData();
            }
        } else {
            // Fallback para navegadores sem suporte
            await API.syncData();
        }
    },

    /**
     * Configura listener de mensagens do Service Worker
     */
    setupServiceWorkerMessages() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.addEventListener('message', (event) => {
                console.log('[TripPlan] Mensagem do SW:', event.data);

                switch (event.data.type) {
                    case 'SYNC_COMPLETE':
                        Toast.success('Sincronizado', 'Seus dados foram sincronizados com sucesso!');
                        // Atualiza página atual se necessário
                        this.initPage(this.currentPage);
                        break;
                }
            });
        }
    },

    /**
     * Rastreia visualização de página (mock)
     */
    trackPageView(pageName) {
        // Mock de analytics
        const event = {
            type: 'page_view',
            page: pageName,
            timestamp: new Date().toISOString(),
            sessionId: Storage.getSessionId()
        };

        console.log('[Analytics]', event);
        
        // Em produção, enviaria para o backend
        // Analytics.track(event);
    },

    /**
     * Obtém estado da aplicação
     */
    getState() {
        return {
            currentPage: this.currentPage,
            isInitialized: this.isInitialized,
            isOnline: this.isOnline,
            user: Storage.getUser(),
            trips: Storage.getTrips()
        };
    }
};

/* =====================================================
   UTILITÁRIOS GLOBAIS
   ===================================================== */

/**
 * Atalho para navegação
 */
function navigateTo(page) {
    window.location.hash = `#${page}`;
}

/**
 * Solicita NPS contextual
 */
function requestNPS(context) {
    // Verifica se já solicitou recentemente
    const lastNPS = Storage.get(STORAGE_KEYS.LAST_NPS);
    const now = Date.now();
    
    if (lastNPS && (now - lastNPS) < 24 * 60 * 60 * 1000) {
        return; // Não solicita mais de uma vez por dia
    }

    // Aguarda um momento para não interromper imediatamente
    setTimeout(() => {
        if (window.NPSFeedback) {
            NPSFeedback.show(context);
            Storage.set(STORAGE_KEYS.LAST_NPS, now);
        }
    }, 3000);
}

/**
 * Solicita permissão de notificação
 */
async function requestNotificationPermission() {
    if (!('Notification' in window)) {
        console.log('[TripPlan] Navegador não suporta notificações');
        return false;
    }

    if (Notification.permission === 'granted') {
        return true;
    }

    if (Notification.permission !== 'denied') {
        const permission = await Notification.requestPermission();
        return permission === 'granted';
    }

    return false;
}

/**
 * Mostra notificação local
 */
function showNotification(title, options = {}) {
    if (Notification.permission === 'granted') {
        const notification = new Notification(title, {
            icon: '/icons/icon-192x192.png',
            badge: '/icons/badge-72x72.png',
            ...options
        });

        notification.onclick = () => {
            window.focus();
            notification.close();
        };

        return notification;
    }
}

/* =====================================================
   INICIALIZAÇÃO
   ===================================================== */

// Aguarda DOM estar pronto
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Exporta para uso global
window.App = App;
window.navigateTo = navigateTo;
window.requestNPS = requestNPS;
window.requestNotificationPermission = requestNotificationPermission;
window.showNotification = showNotification;
