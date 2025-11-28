/* =====================================================
   ITINERARY PAGE - TripPlan
   Personalização de roteiros
   ===================================================== */

const ItineraryPage = {
    itineraries: [],
    selectedItinerary: null,
    selectedCountry: null,
    selectedPlaces: [],

    // Dados de países e locais
    countries: [
        { id: 'france', name: 'França', flag: '🇫🇷', emoji: '🗼' },
        { id: 'japan', name: 'Japão', flag: '🇯🇵', emoji: '🏯' },
        { id: 'brazil', name: 'Brasil', flag: '🇧🇷', emoji: '🏖️' },
        { id: 'italy', name: 'Itália', flag: '🇮🇹', emoji: '🏛️' },
        { id: 'usa', name: 'EUA', flag: '🇺🇸', emoji: '🗽' },
        { id: 'spain', name: 'Espanha', flag: '🇪🇸', emoji: '💃' },
        { id: 'portugal', name: 'Portugal', flag: '🇵🇹', emoji: '🏰' },
        { id: 'uk', name: 'Reino Unido', flag: '🇬🇧', emoji: '🎡' }
    ],

    // Locais por país
    placesByCountry: {
        france: [
            { id: 'eiffel', name: 'Torre Eiffel', category: 'Monumento', icon: '🗼', city: 'Paris' },
            { id: 'louvre', name: 'Museu do Louvre', category: 'Museu', icon: '🖼️', city: 'Paris' },
            { id: 'notredame', name: 'Catedral Notre-Dame', category: 'Monumento', icon: '⛪', city: 'Paris' },
            { id: 'arcotriomphe', name: 'Arco do Triunfo', category: 'Monumento', icon: '🏛️', city: 'Paris' },
            { id: 'montmartre', name: 'Montmartre', category: 'Bairro', icon: '🎨', city: 'Paris' },
            { id: 'versailles', name: 'Palácio de Versalhes', category: 'Palácio', icon: '👑', city: 'Versalhes' },
            { id: 'champselysees', name: 'Champs-Élysées', category: 'Avenida', icon: '🛍️', city: 'Paris' },
            { id: 'seinecruise', name: 'Cruzeiro pelo Sena', category: 'Passeio', icon: '🚢', city: 'Paris' },
            { id: 'moulinrouge', name: 'Moulin Rouge', category: 'Entretenimento', icon: '💃', city: 'Paris' },
            { id: 'jardim_luxemburgo', name: 'Jardim de Luxemburgo', category: 'Parque', icon: '🌳', city: 'Paris' }
        ],
        japan: [
            { id: 'shibuya', name: 'Cruzamento de Shibuya', category: 'Ponto Turístico', icon: '🚶', city: 'Tóquio' },
            { id: 'senso', name: 'Templo Senso-ji', category: 'Templo', icon: '⛩️', city: 'Tóquio' },
            { id: 'fuji', name: 'Monte Fuji', category: 'Natureza', icon: '🗻', city: 'Fujiyoshida' },
            { id: 'fushimi', name: 'Fushimi Inari', category: 'Santuário', icon: '⛩️', city: 'Kyoto' },
            { id: 'harajuku', name: 'Harajuku', category: 'Bairro', icon: '🎀', city: 'Tóquio' },
            { id: 'akihabara', name: 'Akihabara', category: 'Bairro', icon: '🎮', city: 'Tóquio' },
            { id: 'kinkakuji', name: 'Pavilhão Dourado', category: 'Templo', icon: '🏯', city: 'Kyoto' },
            { id: 'tsukiji', name: 'Mercado Tsukiji', category: 'Mercado', icon: '🍣', city: 'Tóquio' }
        ],
        brazil: [
            { id: 'cristo', name: 'Cristo Redentor', category: 'Monumento', icon: '✝️', city: 'Rio de Janeiro' },
            { id: 'copacabana', name: 'Praia de Copacabana', category: 'Praia', icon: '🏖️', city: 'Rio de Janeiro' },
            { id: 'ipanema', name: 'Praia de Ipanema', category: 'Praia', icon: '🌊', city: 'Rio de Janeiro' },
            { id: 'pao_acucar', name: 'Pão de Açúcar', category: 'Monumento', icon: '🚡', city: 'Rio de Janeiro' },
            { id: 'paulista', name: 'Avenida Paulista', category: 'Avenida', icon: '🏙️', city: 'São Paulo' },
            { id: 'ibirapuera', name: 'Parque Ibirapuera', category: 'Parque', icon: '🌳', city: 'São Paulo' },
            { id: 'foz', name: 'Cataratas do Iguaçu', category: 'Natureza', icon: '💧', city: 'Foz do Iguaçu' },
            { id: 'pelourinho', name: 'Pelourinho', category: 'Centro Histórico', icon: '🏘️', city: 'Salvador' }
        ],
        italy: [
            { id: 'coliseu', name: 'Coliseu', category: 'Monumento', icon: '🏟️', city: 'Roma' },
            { id: 'vaticano', name: 'Cidade do Vaticano', category: 'Religioso', icon: '⛪', city: 'Roma' },
            { id: 'pisa', name: 'Torre de Pisa', category: 'Monumento', icon: '🗼', city: 'Pisa' },
            { id: 'veneza', name: 'Canais de Veneza', category: 'Passeio', icon: '🚣', city: 'Veneza' },
            { id: 'duomo', name: 'Duomo de Milão', category: 'Catedral', icon: '⛪', city: 'Milão' },
            { id: 'fontana', name: 'Fontana di Trevi', category: 'Monumento', icon: '⛲', city: 'Roma' },
            { id: 'uffizi', name: 'Galeria Uffizi', category: 'Museu', icon: '🖼️', city: 'Florença' },
            { id: 'pompeia', name: 'Ruínas de Pompeia', category: 'Arqueologia', icon: '🏛️', city: 'Pompeia' }
        ],
        usa: [
            { id: 'liberty', name: 'Estátua da Liberdade', category: 'Monumento', icon: '🗽', city: 'Nova York' },
            { id: 'timessquare', name: 'Times Square', category: 'Praça', icon: '🌃', city: 'Nova York' },
            { id: 'centralpark', name: 'Central Park', category: 'Parque', icon: '🌳', city: 'Nova York' },
            { id: 'grandcanyon', name: 'Grand Canyon', category: 'Natureza', icon: '🏜️', city: 'Arizona' },
            { id: 'hollywood', name: 'Hollywood', category: 'Entretenimento', icon: '🎬', city: 'Los Angeles' },
            { id: 'goldengate', name: 'Golden Gate Bridge', category: 'Ponte', icon: '🌉', city: 'São Francisco' },
            { id: 'disney', name: 'Walt Disney World', category: 'Parque', icon: '🏰', city: 'Orlando' },
            { id: 'lasvegas', name: 'Las Vegas Strip', category: 'Entretenimento', icon: '🎰', city: 'Las Vegas' }
        ],
        spain: [
            { id: 'sagrada', name: 'Sagrada Família', category: 'Basílica', icon: '⛪', city: 'Barcelona' },
            { id: 'parkguell', name: 'Park Güell', category: 'Parque', icon: '🌳', city: 'Barcelona' },
            { id: 'prado', name: 'Museu do Prado', category: 'Museu', icon: '🖼️', city: 'Madri' },
            { id: 'alhambra', name: 'Alhambra', category: 'Palácio', icon: '🏰', city: 'Granada' },
            { id: 'ramblas', name: 'Las Ramblas', category: 'Avenida', icon: '🚶', city: 'Barcelona' },
            { id: 'retiro', name: 'Parque del Retiro', category: 'Parque', icon: '🌳', city: 'Madri' },
            { id: 'flamenco', name: 'Show de Flamenco', category: 'Entretenimento', icon: '💃', city: 'Sevilha' },
            { id: 'plazamayor', name: 'Plaza Mayor', category: 'Praça', icon: '🏛️', city: 'Madri' }
        ],
        portugal: [
            { id: 'belem', name: 'Torre de Belém', category: 'Monumento', icon: '🏰', city: 'Lisboa' },
            { id: 'sintra', name: 'Palácio da Pena', category: 'Palácio', icon: '👑', city: 'Sintra' },
            { id: 'jeronimos', name: 'Mosteiro dos Jerónimos', category: 'Monumento', icon: '⛪', city: 'Lisboa' },
            { id: 'alfama', name: 'Alfama', category: 'Bairro', icon: '🏘️', city: 'Lisboa' },
            { id: 'ribeira', name: 'Ribeira', category: 'Bairro', icon: '🌊', city: 'Porto' },
            { id: 'livraria', name: 'Livraria Lello', category: 'Cultura', icon: '📚', city: 'Porto' },
            { id: 'fado', name: 'Casa de Fado', category: 'Entretenimento', icon: '🎵', city: 'Lisboa' },
            { id: 'nazare', name: 'Praia da Nazaré', category: 'Praia', icon: '🌊', city: 'Nazaré' }
        ],
        uk: [
            { id: 'bigben', name: 'Big Ben', category: 'Monumento', icon: '🕐', city: 'Londres' },
            { id: 'buckingham', name: 'Palácio de Buckingham', category: 'Palácio', icon: '👑', city: 'Londres' },
            { id: 'towerlondon', name: 'Torre de Londres', category: 'Monumento', icon: '🏰', city: 'Londres' },
            { id: 'londoneye', name: 'London Eye', category: 'Atração', icon: '🎡', city: 'Londres' },
            { id: 'britishmuseum', name: 'British Museum', category: 'Museu', icon: '🏛️', city: 'Londres' },
            { id: 'stonehenge', name: 'Stonehenge', category: 'Monumento', icon: '🪨', city: 'Salisbury' },
            { id: 'abbeyroad', name: 'Abbey Road', category: 'Cultura', icon: '🎵', city: 'Londres' },
            { id: 'hydepark', name: 'Hyde Park', category: 'Parque', icon: '🌳', city: 'Londres' }
        ]
    },

    /**
     * Inicializa a página
     */
    init() {
        this.loadMockData();
        this.render();
        this.bindEvents();
    },

    /**
     * Carrega dados mockados
     */
    loadMockData() {
        this.itineraries = [
            {
                id: '1',
                name: 'Roteiro Paris Romântica',
                destination: 'Paris, França',
                duration: '5 dias',
                type: 'romantic',
                image: '🗼',
                days: [
                    {
                        day: 1,
                        title: 'Chegada e Tour Eiffel',
                        activities: [
                            { time: '14:00', title: 'Check-in no hotel', type: 'hotel' },
                            { time: '16:00', title: 'Passeio pela Torre Eiffel', type: 'activity' },
                            { time: '20:00', title: 'Jantar no Le Jules Verne', type: 'restaurant' }
                        ]
                    },
                    {
                        day: 2,
                        title: 'Arte e Cultura',
                        activities: [
                            { time: '09:00', title: 'Museu do Louvre', type: 'activity' },
                            { time: '13:00', title: 'Almoço no Café de Flore', type: 'restaurant' },
                            { time: '15:00', title: 'Passeio pelo Jardim de Luxemburgo', type: 'activity' }
                        ]
                    }
                ],
                rating: 4.8,
                reviews: 124
            },
            {
                id: '2',
                name: 'Aventura em Tóquio',
                destination: 'Tóquio, Japão',
                duration: '7 dias',
                type: 'adventure',
                image: '🏯',
                days: [
                    {
                        day: 1,
                        title: 'Descobrindo Shibuya',
                        activities: [
                            { time: '10:00', title: 'Cruzamento de Shibuya', type: 'activity' },
                            { time: '12:00', title: 'Ramen no Ichiran', type: 'restaurant' },
                            { time: '14:00', title: 'Harajuku e Takeshita Street', type: 'activity' }
                        ]
                    }
                ],
                rating: 4.9,
                reviews: 89
            },
            {
                id: '3',
                name: 'Rio de Janeiro Tropical',
                destination: 'Rio de Janeiro, Brasil',
                duration: '4 dias',
                type: 'beach',
                image: '🏖️',
                days: [
                    {
                        day: 1,
                        title: 'Praias e Cristo',
                        activities: [
                            { time: '08:00', title: 'Praia de Copacabana', type: 'activity' },
                            { time: '12:00', title: 'Almoço na Confeitaria Colombo', type: 'restaurant' },
                            { time: '15:00', title: 'Cristo Redentor', type: 'activity' }
                        ]
                    }
                ],
                rating: 4.7,
                reviews: 156
            }
        ];
    },

    /**
     * Renderiza a página
     */
    render() {
        const page = document.getElementById('page-itinerary');

        page.innerHTML = `
            <div class="page-header">
                <div class="page-header-content">
                    <h1>Roteiros Personalizados</h1>
                    <p>Explore roteiros prontos ou crie o seu próprio</p>
                </div>
                <div class="page-header-actions">
                    <button class="btn btn-primary" id="btn-create-itinerary">
                        <i class="fas fa-plus"></i>
                        Criar Roteiro
                    </button>
                </div>
            </div>

            <!-- Filtros -->
            <div class="itinerary-filters">
                <div class="filter-group">
                    <button class="filter-btn active" data-filter="all">Todos</button>
                    <button class="filter-btn" data-filter="romantic">🌹 Romântico</button>
                    <button class="filter-btn" data-filter="adventure">🏔️ Aventura</button>
                    <button class="filter-btn" data-filter="beach">🏖️ Praia</button>
                    <button class="filter-btn" data-filter="culture">🏛️ Cultural</button>
                </div>
                <div class="search-box">
                    <i class="fas fa-search"></i>
                    <input type="text" placeholder="Buscar roteiros..." id="search-itinerary">
                </div>
            </div>

            <!-- Lista de Roteiros -->
            <div class="itinerary-grid">
                ${this.itineraries.map(itinerary => this.renderItineraryCard(itinerary)).join('')}
            </div>
        `;
    },

    /**
     * Renderiza card de roteiro
     */
    renderItineraryCard(itinerary) {
        return `
            <div class="itinerary-card" data-id="${itinerary.id}">
                <div class="itinerary-card-header">
                    <span class="itinerary-image">${itinerary.image}</span>
                    <span class="itinerary-type ${itinerary.type}">${this.getTypeName(itinerary.type)}</span>
                </div>
                <div class="itinerary-card-body">
                    <h3 class="itinerary-name">${itinerary.name}</h3>
                    <p class="itinerary-destination">
                        <i class="fas fa-map-marker-alt"></i>
                        ${itinerary.destination}
                    </p>
                    <div class="itinerary-meta">
                        <span class="itinerary-duration">
                            <i class="fas fa-clock"></i>
                            ${itinerary.duration}
                        </span>
                        <span class="itinerary-rating">
                            <i class="fas fa-star"></i>
                            ${itinerary.rating} (${itinerary.reviews})
                        </span>
                    </div>
                </div>
                <div class="itinerary-card-footer">
                    <button class="btn btn-ghost btn-sm" data-action="preview">
                        <i class="fas fa-eye"></i>
                        Ver detalhes
                    </button>
                    <button class="btn btn-primary btn-sm" data-action="use">
                        <i class="fas fa-plus"></i>
                        Usar roteiro
                    </button>
                </div>
            </div>
        `;
    },

    /**
     * Obtém nome do tipo
     */
    getTypeName(type) {
        const types = {
            romantic: 'Romântico',
            adventure: 'Aventura',
            beach: 'Praia',
            culture: 'Cultural',
            gastronomy: 'Gastronômico'
        };
        return types[type] || type;
    },

    /**
     * Bindear eventos
     */
    bindEvents() {
        const page = document.getElementById('page-itinerary');

        // Filtros
        page.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                page.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.filterItineraries(e.currentTarget.dataset.filter);
            });
        });

        // Cards
        page.querySelectorAll('.itinerary-card').forEach(card => {
            card.querySelector('[data-action="preview"]')?.addEventListener('click', () => {
                this.showItineraryDetails(card.dataset.id);
            });

            card.querySelector('[data-action="use"]')?.addEventListener('click', () => {
                Toast.success('Roteiro adicionado', 'O roteiro foi adicionado à sua viagem!');
            });
        });

        // Criar roteiro
        page.querySelector('#btn-create-itinerary')?.addEventListener('click', () => {
            this.showCreateItinerary();
        });

        // Busca
        page.querySelector('#search-itinerary')?.addEventListener('input', (e) => {
            this.searchItineraries(e.target.value);
        });
    },

    /**
     * Filtra roteiros
     */
    filterItineraries(filter) {
        const cards = document.querySelectorAll('.itinerary-card');
        cards.forEach(card => {
            const itinerary = this.itineraries.find(i => i.id === card.dataset.id);
            if (filter === 'all' || itinerary.type === filter) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    },

    /**
     * Busca roteiros
     */
    searchItineraries(query) {
        const cards = document.querySelectorAll('.itinerary-card');
        const lowerQuery = query.toLowerCase();

        cards.forEach(card => {
            const itinerary = this.itineraries.find(i => i.id === card.dataset.id);
            const matches = 
                itinerary.name.toLowerCase().includes(lowerQuery) ||
                itinerary.destination.toLowerCase().includes(lowerQuery);
            
            card.style.display = matches ? '' : 'none';
        });
    },

    /**
     * Mostra detalhes do roteiro
     */
    showItineraryDetails(id) {
        const itinerary = this.itineraries.find(i => i.id === id);
        if (!itinerary) return;

        const modal = Modal.create({
            title: itinerary.name,
            size: 'large',
            content: `
                <div class="itinerary-details">
                    <div class="itinerary-details-header">
                        <span class="itinerary-emoji">${itinerary.image}</span>
                        <div class="itinerary-details-info">
                            <h3>${itinerary.destination}</h3>
                            <p>${itinerary.duration} • ${itinerary.days?.length || 0} dias planejados</p>
                        </div>
                    </div>
                    
                    <div class="itinerary-days">
                        ${(itinerary.days || []).map(day => `
                            <div class="itinerary-day">
                                <div class="day-header">
                                    <span class="day-number">Dia ${day.day}</span>
                                    <span class="day-title">${day.title}</span>
                                </div>
                                <div class="day-activities">
                                    ${day.activities.map(act => `
                                        <div class="day-activity">
                                            <span class="activity-time">${act.time}</span>
                                            <span class="activity-title">${act.title}</span>
                                            <span class="activity-type ${act.type}">
                                                <i class="fas ${RESERVATION_ICONS[act.type] || 'fa-calendar'}"></i>
                                            </span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `,
            footer: `
                <button class="btn btn-secondary" data-action="close">Fechar</button>
                <button class="btn btn-primary" data-action="use">
                    <i class="fas fa-plus"></i>
                    Usar este roteiro
                </button>
            `
        });

        modal.element.querySelector('[data-action="close"]').onclick = () => modal.destroy();
        modal.element.querySelector('[data-action="use"]').onclick = () => {
            Toast.success('Roteiro adicionado!');
            modal.destroy();
        };

        modal.open();
    },

    /**
     * Mostra formulário de criar roteiro
     */
    showCreateItinerary() {
        this.selectedCountry = null;
        this.selectedPlaces = [];

        const modal = Modal.create({
            title: 'Criar Novo Roteiro',
            size: 'large',
            content: `
                <div class="create-itinerary-form">
                    <div class="form-group">
                        <label class="form-label required">Nome do Roteiro</label>
                        <input type="text" class="form-input" id="itinerary-name" placeholder="Ex: Aventura na Patagônia">
                    </div>

                    <div class="form-group">
                        <label class="form-label required">Selecione o País</label>
                        <div class="country-selector">
                            ${this.countries.map(country => `
                                <div class="country-option" data-country="${country.id}">
                                    <span class="country-flag">${country.flag}</span>
                                    <span class="country-name">${country.name}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="suggested-places" id="suggested-places">
                        <div class="suggested-places-title">
                            <i class="fas fa-map-marked-alt"></i>
                            Locais populares para visitar
                        </div>
                        <div class="places-grid" id="places-grid">
                            <!-- Será preenchido dinamicamente -->
                        </div>
                        <div class="selected-places-summary" id="selected-summary">
                            <span class="selected-count" id="selected-count">0 locais selecionados</span>
                            <span class="clear-selection" id="clear-selection">Limpar seleção</span>
                        </div>
                    </div>

                    <div class="form-row" style="margin-top: var(--spacing-4);">
                        <div class="form-group">
                            <label class="form-label required">Duração (dias)</label>
                            <input type="number" class="form-input" id="itinerary-days" placeholder="Ex: 7" min="1" max="30">
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Tipo de Viagem</label>
                            <select class="form-input form-select" id="itinerary-type">
                                <option value="">Selecione...</option>
                                <option value="adventure">🏔️ Aventura</option>
                                <option value="romantic">🌹 Romântico</option>
                                <option value="beach">🏖️ Praia</option>
                                <option value="culture">🏛️ Cultural</option>
                                <option value="gastronomy">🍽️ Gastronômico</option>
                            </select>
                        </div>
                    </div>
                </div>
            `,
            footer: `
                <button class="btn btn-secondary" data-action="cancel">Cancelar</button>
                <button class="btn btn-primary" data-action="create">
                    <i class="fas fa-check"></i>
                    Criar Roteiro
                </button>
            `
        });

        this.bindCreateModalEvents(modal);
        modal.open();
    },

    /**
     * Bindear eventos do modal de criação
     */
    bindCreateModalEvents(modal) {
        const element = modal.element;

        // Seleção de país
        element.querySelectorAll('.country-option').forEach(option => {
            option.addEventListener('click', () => {
                element.querySelectorAll('.country-option').forEach(o => o.classList.remove('selected'));
                option.classList.add('selected');
                
                this.selectedCountry = option.dataset.country;
                this.selectedPlaces = [];
                this.renderPlaces(element);
            });
        });

        // Limpar seleção
        element.querySelector('#clear-selection')?.addEventListener('click', () => {
            this.selectedPlaces = [];
            element.querySelectorAll('.place-item').forEach(p => p.classList.remove('selected'));
            this.updateSelectedSummary(element);
        });

        // Cancelar
        element.querySelector('[data-action="cancel"]').onclick = () => modal.destroy();

        // Criar
        element.querySelector('[data-action="create"]').onclick = () => {
            const name = element.querySelector('#itinerary-name').value;
            const days = element.querySelector('#itinerary-days').value;
            const type = element.querySelector('#itinerary-type').value;

            if (!name || !this.selectedCountry || !days || !type) {
                Toast.warning('Campos obrigatórios', 'Preencha todos os campos e selecione um país.');
                return;
            }

            const country = this.countries.find(c => c.id === this.selectedCountry);
            
            Toast.success('Roteiro criado!', `${name} com ${this.selectedPlaces.length} locais selecionados.`);
            modal.destroy();
        };
    },

    /**
     * Renderiza locais do país selecionado
     */
    renderPlaces(modalElement) {
        const container = modalElement.querySelector('#suggested-places');
        const grid = modalElement.querySelector('#places-grid');
        const places = this.placesByCountry[this.selectedCountry] || [];

        if (places.length === 0) {
            container.classList.remove('visible');
            return;
        }

        grid.innerHTML = places.map(place => `
            <div class="place-item" data-place="${place.id}">
                <div class="place-icon">${place.icon}</div>
                <div class="place-info">
                    <div class="place-name">${place.name}</div>
                    <div class="place-category">${place.category} • ${place.city}</div>
                </div>
                <div class="place-check">
                    <i class="fas fa-check"></i>
                </div>
            </div>
        `).join('');

        container.classList.add('visible');

        // Bind eventos dos locais
        grid.querySelectorAll('.place-item').forEach(item => {
            item.addEventListener('click', () => {
                const placeId = item.dataset.place;
                
                if (item.classList.contains('selected')) {
                    item.classList.remove('selected');
                    this.selectedPlaces = this.selectedPlaces.filter(p => p !== placeId);
                } else {
                    item.classList.add('selected');
                    this.selectedPlaces.push(placeId);
                }

                this.updateSelectedSummary(modalElement);
            });
        });

        this.updateSelectedSummary(modalElement);
    },

    /**
     * Atualiza resumo de seleção
     */
    updateSelectedSummary(modalElement) {
        const summary = modalElement.querySelector('#selected-summary');
        const count = modalElement.querySelector('#selected-count');
        
        if (this.selectedPlaces.length > 0) {
            summary.classList.add('visible');
            count.textContent = `${this.selectedPlaces.length} ${this.selectedPlaces.length === 1 ? 'local selecionado' : 'locais selecionados'}`;
        } else {
            summary.classList.remove('visible');
        }
    }
};

// Exporta para uso global
window.ItineraryPage = ItineraryPage;
