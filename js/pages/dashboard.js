/* =====================================================
   DASHBOARD PAGE - TripPlan
   Visão consolidada de viagem (Hipótese 4)
   ===================================================== */

const DashboardPage = {
    currentTrip: null,

    /**
     * Inicializa a página
     */
    async init() {
        await this.loadData();
        this.render();
        this.bindEvents();
    },

    /**
     * Carrega dados
     */
    async loadData() {
        const response = await API.getTrips();
        if (response.success && response.data.length > 0) {
            // Pega a viagem mais recente ou em andamento
            this.currentTrip = response.data.find(t => 
                t.status === TRIP_STATUS.IN_PROGRESS || 
                t.status === TRIP_STATUS.CONFIRMED
            ) || response.data[0];
        }
    },

    /**
     * Renderiza a página
     */
    render() {
        const page = document.getElementById('page-dashboard');
        
        // Dados mockados para demonstração
        const mockTrip = this.currentTrip || {
            id: 'demo',
            destination: 'Paris, França',
            startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
            endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
            status: TRIP_STATUS.PLANNING
        };

        page.innerHTML = `
            <div class="page-header">
                <div class="page-header-content">
                    <h1>Dashboard</h1>
                    <p>Bem-vindo ao TripPlan! Aqui está o resumo da sua viagem.</p>
                </div>
                <div class="page-header-actions">
                    <button class="btn btn-secondary" id="btn-sync-data">
                        <i class="fas fa-sync-alt"></i>
                        Sincronizar
                    </button>
                    <button class="btn btn-primary" id="btn-new-trip">
                        <i class="fas fa-plus"></i>
                        Nova Viagem
                    </button>
                </div>
            </div>

            <!-- Stats Cards -->
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-icon flights">
                            <i class="fas fa-plane"></i>
                        </div>
                    </div>
                    <div class="stat-card-value">2</div>
                    <div class="stat-card-label">Voos Reservados</div>
                    <div class="stat-card-trend up">
                        <i class="fas fa-check-circle"></i>
                        Confirmados
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-icon hotels">
                            <i class="fas fa-hotel"></i>
                        </div>
                    </div>
                    <div class="stat-card-value">3</div>
                    <div class="stat-card-label">Noites de Hospedagem</div>
                    <div class="stat-card-trend up">
                        <i class="fas fa-check-circle"></i>
                        Confirmadas
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-icon activities">
                            <i class="fas fa-hiking"></i>
                        </div>
                    </div>
                    <div class="stat-card-value">5</div>
                    <div class="stat-card-label">Atividades Planejadas</div>
                    <div class="stat-card-trend">
                        <i class="fas fa-clock"></i>
                        2 pendentes
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-icon days">
                            <i class="fas fa-calendar-check"></i>
                        </div>
                    </div>
                    <div class="stat-card-value">7</div>
                    <div class="stat-card-label">Dias de Viagem</div>
                    <div class="stat-card-trend up">
                        <i class="fas fa-arrow-right"></i>
                        Em ${Helpers.daysBetween(new Date(), mockTrip.startDate)} dias
                    </div>
                </div>
            </div>

            <div class="dashboard-grid">
                <div class="dashboard-main">
                    <!-- Current Trip Card -->
                    <div class="current-trip-card">
                        <div class="trip-card-header">
                            <div class="trip-card-info">
                                <div class="trip-destination">${mockTrip.destination}</div>
                                <div class="trip-dates">
                                    <i class="fas fa-calendar"></i>
                                    ${Helpers.formatDate(mockTrip.startDate)} - ${Helpers.formatDate(mockTrip.endDate)}
                                </div>
                            </div>
                            <span class="trip-status-badge">${this.getStatusLabel(mockTrip.status)}</span>
                        </div>

                        <div class="trip-quick-info">
                            <div class="quick-info-item">
                                <i class="fas fa-plane-departure"></i>
                                <span class="quick-info-value">GRU → CDG</span>
                                <span class="quick-info-label">Voo de Ida</span>
                            </div>
                            <div class="quick-info-item">
                                <i class="fas fa-hotel"></i>
                                <span class="quick-info-value">Hotel Le Marais</span>
                                <span class="quick-info-label">Hospedagem</span>
                            </div>
                            <div class="quick-info-item">
                                <i class="fas fa-plane-arrival"></i>
                                <span class="quick-info-value">CDG → GRU</span>
                                <span class="quick-info-label">Voo de Volta</span>
                            </div>
                        </div>

                        <div class="trip-progress">
                            <div class="trip-progress-header">
                                <span>Progresso do Planejamento</span>
                                <span>75%</span>
                            </div>
                            <div class="trip-progress-bar">
                                <div class="trip-progress-fill" style="width: 75%"></div>
                            </div>
                        </div>
                    </div>

                    <!-- Upcoming Reservations -->
                    <div class="upcoming-section">
                        <div class="section-header">
                            <h3 class="section-title">Próximas Reservas</h3>
                            <a href="#timeline" class="section-link" data-page="timeline">Ver Todas</a>
                        </div>
                        
                        <div class="reservation-list">
                            ${this.renderReservationItem({
                                type: 'flight',
                                title: 'Voo São Paulo → Paris',
                                info: 'LATAM LA8042 • Econômica',
                                date: mockTrip.startDate,
                                time: '22:15'
                            })}
                            ${this.renderReservationItem({
                                type: 'hotel',
                                title: 'Check-in Hotel Le Marais',
                                info: 'Quarto Deluxe • 7 noites',
                                date: Helpers.addDays(mockTrip.startDate, 1),
                                time: '15:00'
                            })}
                            ${this.renderReservationItem({
                                type: 'activity',
                                title: 'Tour pela Torre Eiffel',
                                info: 'Ingresso com acesso ao topo',
                                date: Helpers.addDays(mockTrip.startDate, 2),
                                time: '10:00'
                            })}
                            ${this.renderReservationItem({
                                type: 'restaurant',
                                title: 'Jantar Le Petit Cler',
                                info: 'Reserva para 2 pessoas',
                                date: Helpers.addDays(mockTrip.startDate, 2),
                                time: '20:00'
                            })}
                        </div>
                    </div>
                </div>

                <div class="dashboard-sidebar">
                    <!-- Weather Widget -->
                    <div class="weather-widget">
                        <div class="weather-header">
                            <span class="weather-location">Paris, FR</span>
                            <span class="weather-date">${Helpers.formatDate(new Date())}</span>
                        </div>
                        <div class="weather-main">
                            <i class="fas fa-sun weather-icon"></i>
                            <div>
                                <div class="weather-temp">18°C</div>
                                <div class="weather-desc">Ensolarado</div>
                            </div>
                        </div>
                        <div class="weather-details">
                            <div class="weather-detail">
                                <span class="weather-detail-value">65%</span>
                                <span class="weather-detail-label">Umidade</span>
                            </div>
                            <div class="weather-detail">
                                <span class="weather-detail-value">12 km/h</span>
                                <span class="weather-detail-label">Vento</span>
                            </div>
                            <div class="weather-detail">
                                <span class="weather-detail-value">10%</span>
                                <span class="weather-detail-label">Chuva</span>
                            </div>
                        </div>
                    </div>

                    <!-- Group Widget -->
                    <div class="group-widget">
                        <div class="group-widget-header">
                            <h4 class="group-widget-title">Companheiros de Viagem</h4>
                            <button class="btn btn-ghost btn-sm">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <div class="group-members-list">
                            ${this.renderGroupMember({ name: 'Você', role: 'Organizador', online: true, color: '#4F46E5' })}
                            ${this.renderGroupMember({ name: 'Maria Silva', role: 'Membro', online: true, color: '#0D9488' })}
                            ${this.renderGroupMember({ name: 'João Santos', role: 'Membro', online: false, color: '#DC2626' })}
                        </div>
                    </div>

                    <!-- Quick Actions -->
                    <div class="quick-actions-widget">
                        <h4 class="quick-actions-title">Ações Rápidas</h4>
                        <div class="quick-actions-grid">
                            <button class="quick-action-btn" data-action="add-flight">
                                <i class="fas fa-plane"></i>
                                <span>Voo</span>
                            </button>
                            <button class="quick-action-btn" data-action="add-hotel">
                                <i class="fas fa-hotel"></i>
                                <span>Hotel</span>
                            </button>
                            <button class="quick-action-btn" data-action="add-activity">
                                <i class="fas fa-hiking"></i>
                                <span>Atividade</span>
                            </button>
                            <button class="quick-action-btn" data-action="download-offline">
                                <i class="fas fa-download"></i>
                                <span>Offline</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Renderiza item de reserva
     */
    renderReservationItem(reservation) {
        const iconClass = RESERVATION_ICONS[reservation.type] || RESERVATION_ICONS.other;
        return `
            <div class="reservation-item" data-type="${reservation.type}">
                <div class="reservation-icon ${reservation.type}">
                    <i class="fas ${iconClass}"></i>
                </div>
                <div class="reservation-details">
                    <div class="reservation-title">${reservation.title}</div>
                    <div class="reservation-info">
                        <span><i class="fas fa-info-circle"></i> ${reservation.info}</span>
                    </div>
                </div>
                <div class="reservation-time">
                    <div class="reservation-date">${Helpers.formatDate(reservation.date, { day: '2-digit', month: 'short' })}</div>
                    <div class="reservation-hour">${reservation.time}</div>
                </div>
            </div>
        `;
    },

    /**
     * Renderiza membro do grupo
     */
    renderGroupMember(member) {
        return `
            <div class="group-member">
                <div class="member-avatar" style="background-color: ${member.color}20; color: ${member.color}">
                    ${Helpers.getInitials(member.name)}
                </div>
                <div class="member-info">
                    <div class="member-name">${member.name}</div>
                    <div class="member-role">${member.role}</div>
                </div>
                <div class="member-status ${member.online ? 'online' : 'offline'}"></div>
            </div>
        `;
    },

    /**
     * Obtém label do status
     */
    getStatusLabel(status) {
        const labels = {
            [TRIP_STATUS.PLANNING]: 'Planejando',
            [TRIP_STATUS.CONFIRMED]: 'Confirmada',
            [TRIP_STATUS.IN_PROGRESS]: 'Em Andamento',
            [TRIP_STATUS.COMPLETED]: 'Concluída',
            [TRIP_STATUS.CANCELLED]: 'Cancelada'
        };
        return labels[status] || 'Desconhecido';
    },

    /**
     * Bindear eventos
     */
    bindEvents() {
        const page = document.getElementById('page-dashboard');

        // Nova viagem
        page.querySelector('#btn-new-trip')?.addEventListener('click', () => {
            App.navigateTo('planning');
        });

        // Sincronizar
        page.querySelector('#btn-sync-data')?.addEventListener('click', async () => {
            Toast.info('Sincronizando', 'Atualizando dados...');
            await API.syncData();
            Toast.success('Sincronizado', 'Dados atualizados com sucesso!');
        });

        // Ações rápidas
        page.querySelectorAll('.quick-action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                this.handleQuickAction(action);
            });
        });

        // Links de navegação
        page.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pageName = e.currentTarget.dataset.page;
                App.navigateTo(pageName);
            });
        });
    },

    /**
     * Trata ações rápidas
     */
    handleQuickAction(action) {
        switch (action) {
            case 'add-flight':
            case 'add-hotel':
            case 'add-activity':
                App.navigateTo('timeline');
                break;
            case 'download-offline':
                App.navigateTo('offline');
                break;
        }
    }
};

// Exporta para uso global
window.DashboardPage = DashboardPage;
