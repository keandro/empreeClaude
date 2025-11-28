/* =====================================================
   TIMELINE PAGE - TripPlan
   Sincronização de horários e reservas (Hipótese 5)
   ===================================================== */

const TimelinePage = {
    selectedDate: new Date(),
    events: [],
    conflicts: [],

    /**
     * Inicializa a página
     */
    async init() {
        this.loadMockData();
        this.detectConflicts();
        this.render();
        this.bindEvents();
    },

    /**
     * Carrega dados mockados
     */
    loadMockData() {
        const baseDate = new Date();
        
        this.events = [
            {
                id: '1',
                type: 'flight',
                title: 'Voo São Paulo → Paris',
                startTime: new Date(baseDate.getTime() + 7 * 24 * 60 * 60 * 1000).setHours(22, 15),
                endTime: new Date(baseDate.getTime() + 8 * 24 * 60 * 60 * 1000).setHours(14, 30),
                details: {
                    airline: 'LATAM LA8042',
                    departure: 'GRU',
                    arrival: 'CDG',
                    class: 'Econômica'
                }
            },
            {
                id: '2',
                type: 'hotel',
                title: 'Check-in Hotel Le Marais',
                startTime: new Date(baseDate.getTime() + 8 * 24 * 60 * 60 * 1000).setHours(15, 0),
                endTime: new Date(baseDate.getTime() + 8 * 24 * 60 * 60 * 1000).setHours(16, 0),
                details: {
                    hotelName: 'Hotel Le Marais',
                    roomType: 'Quarto Deluxe',
                    nights: 7
                }
            },
            {
                id: '3',
                type: 'activity',
                title: 'Tour pela Torre Eiffel',
                startTime: new Date(baseDate.getTime() + 9 * 24 * 60 * 60 * 1000).setHours(10, 0),
                endTime: new Date(baseDate.getTime() + 9 * 24 * 60 * 60 * 1000).setHours(13, 0),
                details: {
                    location: 'Torre Eiffel',
                    includes: 'Acesso ao topo'
                }
            },
            {
                id: '4',
                type: 'restaurant',
                title: 'Almoço no Le Petit Cler',
                startTime: new Date(baseDate.getTime() + 9 * 24 * 60 * 60 * 1000).setHours(12, 30),
                endTime: new Date(baseDate.getTime() + 9 * 24 * 60 * 60 * 1000).setHours(14, 0),
                details: {
                    restaurant: 'Le Petit Cler',
                    guests: 2
                }
            },
            {
                id: '5',
                type: 'activity',
                title: 'Museu do Louvre',
                startTime: new Date(baseDate.getTime() + 10 * 24 * 60 * 60 * 1000).setHours(9, 0),
                endTime: new Date(baseDate.getTime() + 10 * 24 * 60 * 60 * 1000).setHours(14, 0),
                details: {
                    location: 'Louvre',
                    includes: 'Entrada prioritária'
                }
            },
            {
                id: '6',
                type: 'transport',
                title: 'Transfer para Versalhes',
                startTime: new Date(baseDate.getTime() + 11 * 24 * 60 * 60 * 1000).setHours(8, 0),
                endTime: new Date(baseDate.getTime() + 11 * 24 * 60 * 60 * 1000).setHours(9, 30),
                details: {
                    from: 'Hotel',
                    to: 'Palácio de Versalhes'
                }
            }
        ];
    },

    /**
     * Detecta conflitos de horários
     */
    detectConflicts() {
        this.conflicts = [];
        
        for (let i = 0; i < this.events.length; i++) {
            for (let j = i + 1; j < this.events.length; j++) {
                if (Helpers.hasTimeConflict(this.events[i], this.events[j])) {
                    this.conflicts.push({
                        event1: this.events[i],
                        event2: this.events[j]
                    });
                    // Marca eventos com conflito
                    this.events[i].hasConflict = true;
                    this.events[j].hasConflict = true;
                }
            }
        }
    },

    /**
     * Renderiza a página
     */
    render() {
        const page = document.getElementById('page-timeline');
        
        page.innerHTML = `
            <div class="timeline-header">
                <div class="timeline-header-left">
                    <h1>Timeline da Viagem</h1>
                    <p>Visualize e sincronize todos os seus compromissos</p>
                </div>
                <div class="timeline-header-actions">
                    <button class="btn btn-secondary" id="btn-sync-calendar">
                        <i class="fas fa-sync-alt"></i>
                        Sincronizar
                    </button>
                    <button class="btn btn-primary" id="btn-add-event">
                        <i class="fas fa-plus"></i>
                        Adicionar Evento
                    </button>
                </div>
            </div>

            <!-- Sync Status Bar -->
            <div class="sync-status-bar">
                <div class="sync-status-left">
                    <div class="sync-status-indicator">
                        <div class="sync-pulse ${this.conflicts.length > 0 ? 'warning' : ''}"></div>
                        <span class="sync-text">
                            ${this.conflicts.length > 0 ? 'Conflitos detectados' : 'Sincronizado'}
                        </span>
                    </div>
                    <span class="sync-last-update">Última atualização: ${Helpers.formatDateTime(new Date())}</span>
                </div>
                <div class="sync-conflicts ${this.conflicts.length === 0 ? 'none' : ''}">
                    <i class="fas ${this.conflicts.length > 0 ? 'fa-exclamation-triangle' : 'fa-check-circle'}"></i>
                    ${this.conflicts.length > 0 ? `${this.conflicts.length} conflito(s)` : 'Sem conflitos'}
                </div>
            </div>

            <div class="timeline-container">
                <!-- Date Selector -->
                <div class="date-selector">
                    <div class="date-selector-header">
                        <span class="date-selector-title">${Helpers.getMonthName(this.selectedDate)} ${this.selectedDate.getFullYear()}</span>
                        <div class="date-nav-buttons">
                            <button class="date-nav-btn" id="btn-prev-month">
                                <i class="fas fa-chevron-left"></i>
                            </button>
                            <button class="date-nav-btn" id="btn-next-month">
                                <i class="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                    <div class="date-list">
                        ${this.renderDateList()}
                    </div>
                </div>

                <!-- Timeline Main -->
                <div class="timeline-main">
                    <div class="timeline-date-header">
                        <div class="timeline-date-info">
                            <h2>${Helpers.formatDate(this.selectedDate, { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
                            <span>${this.getEventsForDate(this.selectedDate).length} eventos</span>
                        </div>
                        <div class="timeline-actions">
                            <button class="btn btn-ghost btn-sm">
                                <i class="fas fa-filter"></i>
                            </button>
                            <button class="btn btn-ghost btn-sm">
                                <i class="fas fa-print"></i>
                            </button>
                        </div>
                    </div>

                    ${this.renderTimelineEvents()}
                </div>
            </div>
        `;
    },

    /**
     * Renderiza lista de datas
     */
    renderDateList() {
        const dates = [];
        const baseDate = new Date();
        
        for (let i = 0; i < 14; i++) {
            const date = new Date(baseDate.getTime() + i * 24 * 60 * 60 * 1000);
            dates.push(date);
        }

        return dates.map(date => {
            const isSelected = Helpers.isSameDay(date, this.selectedDate);
            const isToday = Helpers.isToday(date);
            const eventsForDate = this.getEventsForDate(date);
            const eventTypes = [...new Set(eventsForDate.map(e => e.type))];

            return `
                <div class="date-item ${isSelected ? 'active' : ''} ${isToday ? 'today' : ''}" 
                     data-date="${date.toISOString()}">
                    <div class="date-day">
                        <span class="date-day-number">${date.getDate()}</span>
                        <span class="date-day-name">${Helpers.getDayName(date)}</span>
                    </div>
                    <div class="date-info">
                        <div class="date-full">${Helpers.formatDate(date, { day: 'numeric', month: 'short' })}</div>
                        <div class="date-events-count">
                            ${eventsForDate.length} ${eventsForDate.length === 1 ? 'evento' : 'eventos'}
                        </div>
                    </div>
                    <div class="date-indicators">
                        ${eventTypes.map(type => `<div class="date-indicator ${type}"></div>`).join('')}
                    </div>
                </div>
            `;
        }).join('');
    },

    /**
     * Renderiza eventos da timeline
     */
    renderTimelineEvents() {
        const eventsForDate = this.getEventsForDate(this.selectedDate);

        if (eventsForDate.length === 0) {
            return `
                <div class="empty-state">
                    <div class="empty-state-icon">
                        <i class="fas fa-calendar-day"></i>
                    </div>
                    <h4 class="empty-state-title">Nenhum evento neste dia</h4>
                    <p class="empty-state-description">
                        Adicione voos, hotéis ou atividades para começar a planejar.
                    </p>
                    <button class="btn btn-primary" id="btn-add-first-event">
                        <i class="fas fa-plus"></i>
                        Adicionar Evento
                    </button>
                </div>
            `;
        }

        // Ordena por horário
        const sortedEvents = [...eventsForDate].sort((a, b) => 
            new Date(a.startTime) - new Date(b.startTime)
        );

        return `
            <div class="timeline-events">
                ${sortedEvents.map(event => this.renderTimelineEvent(event)).join('')}
            </div>

            <div class="add-event-container">
                <button class="add-event-btn" id="btn-add-event-inline">
                    <i class="fas fa-plus"></i>
                    Adicionar evento neste dia
                </button>
            </div>
        `;
    },

    /**
     * Renderiza evento individual
     */
    renderTimelineEvent(event) {
        const startTime = new Date(event.startTime);
        const endTime = new Date(event.endTime);
        const conflict = this.conflicts.find(c => c.event1.id === event.id || c.event2.id === event.id);

        return `
            <div class="timeline-event ${event.type} ${event.hasConflict ? 'conflict' : ''}" data-event-id="${event.id}">
                <div class="event-time">
                    ${Helpers.formatTime(startTime)} - ${Helpers.formatTime(endTime)}
                </div>
                <div class="event-card ${event.type} ${event.hasConflict ? 'conflict' : ''}">
                    <div class="event-header">
                        <span class="event-type-badge ${event.type}">
                            <i class="fas ${RESERVATION_ICONS[event.type]}"></i>
                            ${this.getEventTypeName(event.type)}
                        </span>
                        <div class="event-actions">
                            <button class="event-action-btn" title="Editar">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="event-action-btn" title="Excluir">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                    <div class="event-title">${event.title}</div>
                    <div class="event-details">
                        ${this.renderEventDetails(event)}
                    </div>
                    ${conflict ? this.renderConflictWarning(conflict, event) : ''}
                </div>
            </div>
        `;
    },

    /**
     * Renderiza detalhes do evento
     */
    renderEventDetails(event) {
        const details = [];

        switch (event.type) {
            case 'flight':
                details.push(`<span><i class="fas fa-plane"></i> ${event.details.airline}</span>`);
                details.push(`<span><i class="fas fa-route"></i> ${event.details.departure} → ${event.details.arrival}</span>`);
                break;
            case 'hotel':
                details.push(`<span><i class="fas fa-bed"></i> ${event.details.roomType}</span>`);
                details.push(`<span><i class="fas fa-moon"></i> ${event.details.nights} noites</span>`);
                break;
            case 'activity':
                details.push(`<span><i class="fas fa-map-marker-alt"></i> ${event.details.location}</span>`);
                if (event.details.includes) {
                    details.push(`<span><i class="fas fa-check"></i> ${event.details.includes}</span>`);
                }
                break;
            case 'restaurant':
                details.push(`<span><i class="fas fa-utensils"></i> ${event.details.restaurant}</span>`);
                details.push(`<span><i class="fas fa-users"></i> ${event.details.guests} pessoas</span>`);
                break;
            case 'transport':
                details.push(`<span><i class="fas fa-car"></i> ${event.details.from} → ${event.details.to}</span>`);
                break;
        }

        return details.join('');
    },

    /**
     * Renderiza aviso de conflito
     */
    renderConflictWarning(conflict, event) {
        const otherEvent = conflict.event1.id === event.id ? conflict.event2 : conflict.event1;

        return `
            <div class="conflict-warning">
                <div class="conflict-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <div class="conflict-text">
                    <div class="conflict-title">Conflito de Horário</div>
                    <div class="conflict-desc">Sobrepõe com "${otherEvent.title}"</div>
                </div>
                <button class="btn btn-ghost btn-sm conflict-action">
                    Resolver
                </button>
            </div>
        `;
    },

    /**
     * Obtém eventos para uma data
     */
    getEventsForDate(date) {
        return this.events.filter(event => {
            const eventDate = new Date(event.startTime);
            return Helpers.isSameDay(eventDate, date);
        });
    },

    /**
     * Obtém nome do tipo de evento
     */
    getEventTypeName(type) {
        const names = {
            flight: 'Voo',
            hotel: 'Hotel',
            activity: 'Atividade',
            restaurant: 'Restaurante',
            transport: 'Transporte'
        };
        return names[type] || 'Evento';
    },

    /**
     * Bindear eventos
     */
    bindEvents() {
        const page = document.getElementById('page-timeline');

        // Seleção de data
        page.querySelectorAll('.date-item').forEach(item => {
            item.addEventListener('click', () => {
                this.selectedDate = new Date(item.dataset.date);
                this.render();
                this.bindEvents();
            });
        });

        // Navegação de mês
        page.querySelector('#btn-prev-month')?.addEventListener('click', () => {
            this.selectedDate.setMonth(this.selectedDate.getMonth() - 1);
            this.render();
            this.bindEvents();
        });

        page.querySelector('#btn-next-month')?.addEventListener('click', () => {
            this.selectedDate.setMonth(this.selectedDate.getMonth() + 1);
            this.render();
            this.bindEvents();
        });

        // Sincronizar
        page.querySelector('#btn-sync-calendar')?.addEventListener('click', async () => {
            Toast.info('Sincronizando', 'Atualizando calendário...');
            await API.syncData();
            Toast.success('Sincronizado', 'Calendário atualizado!');
            
            // Mostra NPS após uso da sincronização
            setTimeout(() => {
                NPSFeedback.show('sync');
            }, 2000);
        });

        // Adicionar evento
        const addEventHandler = () => this.showAddEventModal();
        page.querySelector('#btn-add-event')?.addEventListener('click', addEventHandler);
        page.querySelector('#btn-add-event-inline')?.addEventListener('click', addEventHandler);
        page.querySelector('#btn-add-first-event')?.addEventListener('click', addEventHandler);

        // Resolver conflitos
        page.querySelectorAll('.conflict-action').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.showConflictResolver();
            });
        });
    },

    /**
     * Mostra modal de adicionar evento
     */
    async showAddEventModal() {
        const modal = Modal.create({
            title: 'Adicionar Evento',
            content: `
                <div class="form-group">
                    <label class="form-label required">Tipo de Evento</label>
                    <select class="form-input form-select" id="event-type">
                        <option value="flight">✈️ Voo</option>
                        <option value="hotel">🏨 Hotel</option>
                        <option value="activity">🎯 Atividade</option>
                        <option value="restaurant">🍽️ Restaurante</option>
                        <option value="transport">🚗 Transporte</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label required">Título</label>
                    <input type="text" class="form-input" id="event-title" placeholder="Ex: Voo para Paris">
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label required">Data</label>
                        <input type="date" class="form-input" id="event-date" value="${this.selectedDate.toISOString().split('T')[0]}">
                    </div>
                    <div class="form-group">
                        <label class="form-label required">Horário</label>
                        <input type="time" class="form-input" id="event-time" value="10:00">
                    </div>
                </div>
            `,
            footer: `
                <button class="btn btn-secondary" data-action="cancel">Cancelar</button>
                <button class="btn btn-primary" data-action="save">Salvar</button>
            `
        });

        modal.element.querySelector('[data-action="cancel"]').addEventListener('click', modal.destroy);
        modal.element.querySelector('[data-action="save"]').addEventListener('click', () => {
            Toast.success(MESSAGES.SUCCESS.RESERVATION_ADDED);
            modal.destroy();
        });

        modal.open();
    },

    /**
     * Mostra resolvedor de conflitos
     */
    showConflictResolver() {
        Modal.alert({
            title: 'Resolver Conflito',
            message: 'Esta funcionalidade permite ajustar automaticamente os horários para evitar conflitos. Em breve!',
            type: 'info'
        });
    }
};

// Exporta para uso global
window.TimelinePage = TimelinePage;
