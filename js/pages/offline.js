/* =====================================================
   OFFLINE PAGE - TripPlan
   Funcionalidade de acesso offline (Hipótese 3)
   ===================================================== */

const OfflinePage = {
    isOnline: navigator.onLine,
    downloadedItems: [],

    /**
     * Inicializa a página
     */
    init() {
        this.loadDownloadedItems();
        this.setupOnlineListener();
        this.render();
        this.bindEvents();
    },

    /**
     * Carrega itens baixados
     */
    loadDownloadedItems() {
        // Dados mockados
        this.downloadedItems = [
            {
                id: '1',
                type: 'trip',
                name: 'Viagem Paris 2024',
                size: 2.4 * 1024 * 1024,
                downloadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                status: 'downloaded'
            },
            {
                id: '2',
                type: 'map',
                name: 'Mapas de Paris',
                size: 15 * 1024 * 1024,
                downloadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                status: 'downloaded'
            },
            {
                id: '3',
                type: 'doc',
                name: 'Reservas e Confirmações',
                size: 512 * 1024,
                downloadedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                status: 'downloaded'
            }
        ];
    },

    /**
     * Configura listener de conexão
     */
    setupOnlineListener() {
        window.addEventListener('online', () => {
            this.isOnline = true;
            Toast.success('Conectado', 'Você está online novamente!');
            this.render();
            this.bindEvents();
        });

        window.addEventListener('offline', () => {
            this.isOnline = false;
            Toast.warning('Sem conexão', 'Você está offline. Usando dados salvos.');
            this.render();
            this.bindEvents();
        });
    },

    /**
     * Renderiza a página
     */
    render() {
        const page = document.getElementById('page-offline');
        const totalSize = this.downloadedItems.reduce((sum, item) => sum + item.size, 0);
        const storageLimit = 100 * 1024 * 1024; // 100MB
        const usagePercent = (totalSize / storageLimit) * 100;

        page.innerHTML = `
            <div class="offline-header">
                <div class="offline-header-left">
                    <h1>Acesso Offline</h1>
                    <p>Baixe dados para acessar sem internet durante sua viagem</p>
                </div>
                <div class="offline-status-badge ${this.isOnline ? 'online' : 'offline'}">
                    <span class="status-dot"></span>
                    ${this.isOnline ? 'Online' : 'Offline'}
                </div>
            </div>

            <!-- Offline Ready Banner -->
            ${this.downloadedItems.length > 0 ? `
                <div class="offline-ready-banner">
                    <div class="offline-ready-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <div class="offline-ready-content">
                        <div class="offline-ready-title">Pronto para viajar!</div>
                        <div class="offline-ready-desc">
                            Seus dados estão salvos para acesso offline. Você pode consultar sua viagem mesmo sem internet.
                        </div>
                    </div>
                    <button class="offline-ready-action">Ver Dados</button>
                </div>
            ` : ''}

            <!-- Storage Info Card -->
            <div class="storage-info-card">
                <div class="storage-header">
                    <h3 class="storage-title">Uso de Armazenamento</h3>
                    <div class="storage-usage">
                        <span class="storage-usage-value">${Helpers.formatFileSize(totalSize)}</span>
                        <span class="storage-usage-label">de ${Helpers.formatFileSize(storageLimit)}</span>
                    </div>
                </div>
                <div class="storage-bar">
                    <div class="storage-bar-fill" style="width: ${usagePercent}%"></div>
                </div>
                <div class="storage-breakdown">
                    <div class="storage-item">
                        <div class="storage-item-color trips"></div>
                        <div class="storage-item-info">
                            <span class="storage-item-label">Viagens</span>
                            <span class="storage-item-value">2.4 MB</span>
                        </div>
                    </div>
                    <div class="storage-item">
                        <div class="storage-item-color maps"></div>
                        <div class="storage-item-info">
                            <span class="storage-item-label">Mapas</span>
                            <span class="storage-item-value">15 MB</span>
                        </div>
                    </div>
                    <div class="storage-item">
                        <div class="storage-item-color docs"></div>
                        <div class="storage-item-info">
                            <span class="storage-item-label">Documentos</span>
                            <span class="storage-item-value">512 KB</span>
                        </div>
                    </div>
                    <div class="storage-item">
                        <div class="storage-item-color other"></div>
                        <div class="storage-item-info">
                            <span class="storage-item-label">Outros</span>
                            <span class="storage-item-value">0 KB</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="offline-content-grid">
                <div class="offline-main">
                    <!-- Downloadable Content -->
                    <div class="downloadable-section">
                        <div class="section-header">
                            <h3 class="section-title">
                                <i class="fas fa-download"></i>
                                Conteúdo Disponível para Download
                            </h3>
                            <button class="btn btn-primary btn-sm" id="btn-download-all">
                                Baixar Tudo
                            </button>
                        </div>
                        
                        <div class="downloadable-list">
                            ${this.renderDownloadableItem({
                                id: '1',
                                type: 'trip',
                                name: 'Viagem Paris 2024',
                                description: 'Roteiro completo, reservas e informações',
                                size: 2.4 * 1024 * 1024,
                                status: 'downloaded',
                                lastUpdate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
                            })}
                            ${this.renderDownloadableItem({
                                id: '2',
                                type: 'map',
                                name: 'Mapas Offline - Paris',
                                description: 'Mapa da cidade e regiões turísticas',
                                size: 15 * 1024 * 1024,
                                status: 'downloaded',
                                lastUpdate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
                            })}
                            ${this.renderDownloadableItem({
                                id: '3',
                                type: 'doc',
                                name: 'Documentos da Viagem',
                                description: 'Confirmações de reservas e vouchers',
                                size: 512 * 1024,
                                status: 'downloaded',
                                lastUpdate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
                            })}
                            ${this.renderDownloadableItem({
                                id: '4',
                                type: 'map',
                                name: 'Mapas Offline - Versalhes',
                                description: 'Mapa do Palácio e jardins',
                                size: 8 * 1024 * 1024,
                                status: 'available'
                            })}
                        </div>
                    </div>

                    <!-- Auto Sync Settings -->
                    <div class="auto-sync-section" style="margin-top: var(--spacing-5);">
                        <h3 class="section-title" style="margin-bottom: var(--spacing-4);">
                            <i class="fas fa-cog"></i>
                            Configurações de Sincronização
                        </h3>
                        
                        <div class="sync-option">
                            <div class="sync-option-info">
                                <div class="sync-option-title">Sincronização Automática</div>
                                <div class="sync-option-desc">Baixar atualizações automaticamente quando conectado ao Wi-Fi</div>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" id="auto-sync" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>

                        <div class="sync-option">
                            <div class="sync-option-info">
                                <div class="sync-option-title">Baixar Mapas em Wi-Fi</div>
                                <div class="sync-option-desc">Mapas só serão baixados quando conectado ao Wi-Fi</div>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" id="wifi-only" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>

                        <div class="sync-option">
                            <div class="sync-option-info">
                                <div class="sync-option-title">Notificar Atualizações</div>
                                <div class="sync-option-desc">Avisar quando houver novos dados disponíveis</div>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" id="notify-updates" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <div class="offline-sidebar">
                    <!-- Quick Download -->
                    <div class="quick-download-widget">
                        <h4 class="widget-title">Download Rápido</h4>
                        <div class="quick-download-options">
                            <button class="quick-download-btn" data-download="current-trip">
                                <i class="fas fa-suitcase-rolling"></i>
                                <span>Viagem Atual</span>
                            </button>
                            <button class="quick-download-btn" data-download="all-maps">
                                <i class="fas fa-map-marked-alt"></i>
                                <span>Todos os Mapas</span>
                            </button>
                            <button class="quick-download-btn" data-download="documents">
                                <i class="fas fa-file-alt"></i>
                                <span>Documentos</span>
                            </button>
                            <button class="quick-download-btn" data-download="full-backup">
                                <i class="fas fa-database"></i>
                                <span>Backup Completo</span>
                            </button>
                        </div>
                    </div>

                    <!-- Offline Tips -->
                    <div class="offline-tips-widget">
                        <div class="tips-header">
                            <div class="tips-icon">
                                <i class="fas fa-lightbulb"></i>
                            </div>
                            <span class="tips-title">Dicas para Viagem</span>
                        </div>
                        <div class="tips-list">
                            <div class="tip-item">
                                <i class="fas fa-check"></i>
                                <span>Baixe os mapas antes de sair do hotel</span>
                            </div>
                            <div class="tip-item">
                                <i class="fas fa-check"></i>
                                <span>Mantenha os documentos sempre atualizados</span>
                            </div>
                            <div class="tip-item">
                                <i class="fas fa-check"></i>
                                <span>Verifique o espaço disponível no dispositivo</span>
                            </div>
                            <div class="tip-item">
                                <i class="fas fa-check"></i>
                                <span>Sincronize quando tiver Wi-Fi disponível</span>
                            </div>
                        </div>
                    </div>

                    <!-- Recent Downloads -->
                    <div class="recent-downloads-widget">
                        <h4 class="widget-title">Downloads Recentes</h4>
                        ${this.downloadedItems.slice(0, 3).map(item => `
                            <div class="recent-download-item">
                                <div class="recent-download-icon">
                                    <i class="fas ${this.getItemIcon(item.type)}"></i>
                                </div>
                                <div class="recent-download-info">
                                    <div class="recent-download-name">${item.name}</div>
                                    <div class="recent-download-date">${Helpers.timeAgo(item.downloadedAt)}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Renderiza item para download
     */
    renderDownloadableItem(item) {
        const isDownloaded = item.status === 'downloaded';
        const isDownloading = item.status === 'downloading';

        return `
            <div class="downloadable-item ${item.status}" data-item-id="${item.id}">
                <div class="download-icon ${item.type}">
                    <i class="fas ${this.getItemIcon(item.type)}"></i>
                </div>
                <div class="download-info">
                    <div class="download-title">${item.name}</div>
                    <div class="download-meta">
                        <span><i class="fas fa-hdd"></i> ${Helpers.formatFileSize(item.size)}</span>
                        ${item.lastUpdate ? `<span><i class="fas fa-clock"></i> ${Helpers.timeAgo(item.lastUpdate)}</span>` : ''}
                    </div>
                    ${isDownloading ? `
                        <div class="download-progress">
                            <div class="download-progress-bar">
                                <div class="download-progress-fill" style="width: 45%"></div>
                            </div>
                            <div class="download-progress-text">
                                <span>45%</span>
                                <span>${Helpers.formatFileSize(item.size * 0.45)} de ${Helpers.formatFileSize(item.size)}</span>
                            </div>
                        </div>
                    ` : ''}
                </div>
                <div class="download-actions">
                    ${isDownloaded ? `
                        <div class="download-status available">
                            <i class="fas fa-check-circle"></i>
                            Disponível
                        </div>
                        <button class="btn btn-ghost btn-sm" title="Atualizar">
                            <i class="fas fa-sync-alt"></i>
                        </button>
                        <button class="btn btn-ghost btn-sm" title="Remover">
                            <i class="fas fa-trash"></i>
                        </button>
                    ` : isDownloading ? `
                        <button class="btn btn-secondary btn-sm">
                            <i class="fas fa-pause"></i>
                            Pausar
                        </button>
                    ` : `
                        <button class="btn btn-primary btn-sm download-btn" data-download-id="${item.id}">
                            <i class="fas fa-download"></i>
                            Baixar
                        </button>
                    `}
                </div>
            </div>
        `;
    },

    /**
     * Obtém ícone do tipo de item
     */
    getItemIcon(type) {
        const icons = {
            trip: 'fa-suitcase-rolling',
            map: 'fa-map-marked-alt',
            doc: 'fa-file-alt'
        };
        return icons[type] || 'fa-file';
    },

    /**
     * Bindear eventos
     */
    bindEvents() {
        const page = document.getElementById('page-offline');

        // Download individual
        page.querySelectorAll('.download-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const itemId = e.currentTarget.dataset.downloadId;
                await this.downloadItem(itemId);
            });
        });

        // Download all
        page.querySelector('#btn-download-all')?.addEventListener('click', async () => {
            await this.downloadAll();
        });

        // Quick download buttons
        page.querySelectorAll('.quick-download-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const type = e.currentTarget.dataset.download;
                await this.quickDownload(type);
            });
        });
    },

    /**
     * Baixa um item
     */
    async downloadItem(itemId) {
        Toast.info('Baixando', 'Iniciando download...');
        
        // Simula download
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        Toast.success(MESSAGES.SUCCESS.OFFLINE_SAVED);
        this.render();
        this.bindEvents();

        // Mostra NPS após uso do offline
        setTimeout(() => {
            NPSFeedback.show('offline');
        }, 2000);
    },

    /**
     * Baixa todos os itens
     */
    async downloadAll() {
        const confirmed = await Modal.confirm({
            title: 'Baixar Todos os Dados',
            message: 'Isso irá baixar aproximadamente 25 MB de dados. Continuar?',
            confirmText: 'Baixar',
            dangerous: false
        });

        if (confirmed) {
            Toast.info('Baixando', 'Baixando todos os dados...');
            await new Promise(resolve => setTimeout(resolve, 3000));
            Toast.success('Concluído', 'Todos os dados foram baixados!');
            this.render();
            this.bindEvents();
        }
    },

    /**
     * Download rápido
     */
    async quickDownload(type) {
        const typeNames = {
            'current-trip': 'viagem atual',
            'all-maps': 'mapas',
            'documents': 'documentos',
            'full-backup': 'backup completo'
        };

        Toast.info('Baixando', `Baixando ${typeNames[type]}...`);
        await new Promise(resolve => setTimeout(resolve, 2000));
        Toast.success('Concluído', `${Helpers.capitalize(typeNames[type])} baixado com sucesso!`);
    }
};

// Exporta para uso global
window.OfflinePage = OfflinePage;
