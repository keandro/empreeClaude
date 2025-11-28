/* =====================================================
   PLANNING PAGE - TripPlan
   Planejamento de viagem (Hipótese 1)
   ===================================================== */

const PlanningPage = {
    currentStep: 1,
    totalSteps: 4,
    formData: {},

    /**
     * Inicializa a página
     */
    init() {
        this.render();
        this.bindEvents();
        
        // Inicia o timer de planejamento
        Timer.start('new-trip');
    },

    /**
     * Renderiza a página
     */
    render() {
        const page = document.getElementById('page-planning');
        
        page.innerHTML = `
            <div class="planning-header">
                <div class="planning-title-section">
                    <h1>Planejar Nova Viagem</h1>
                    <p>Preencha as informações para criar seu roteiro personalizado</p>
                </div>
                <div class="planning-timer-display">
                    <i class="fas fa-clock"></i>
                    <span class="time" id="inline-timer">00:00:00</span>
                </div>
            </div>

            <!-- Stepper -->
            <div class="planning-stepper">
                ${this.renderStepper()}
            </div>

            <div class="planning-form-container">
                <div class="planning-form">
                    ${this.renderCurrentStep()}
                </div>

                <div class="planning-sidebar">
                    <!-- Summary -->
                    <div class="planning-summary">
                        <h4 class="summary-title">Resumo da Viagem</h4>
                        ${this.renderSummary()}
                    </div>

                    <!-- Tips -->
                    <div class="planning-tips">
                        <div class="tips-title">
                            <i class="fas fa-lightbulb"></i>
                            Dicas
                        </div>
                        <ul class="tips-list">
                            <li>
                                <i class="fas fa-check"></i>
                                Quanto mais detalhes, melhor será seu roteiro
                            </li>
                            <li>
                                <i class="fas fa-check"></i>
                                Considere a época do ano para seu destino
                            </li>
                            <li>
                                <i class="fas fa-check"></i>
                                Reserve atividades populares com antecedência
                            </li>
                        </ul>
                    </div>

                    <!-- AI Suggestions -->
                    <div class="ai-suggestions">
                        <div class="ai-suggestions-header">
                            <div class="ai-badge">
                                <i class="fas fa-robot"></i>
                                IA
                            </div>
                            <span class="ai-suggestions-title">Sugestões Inteligentes</span>
                        </div>
                        <div class="suggestion-cards">
                            <div class="suggestion-card">
                                <div class="suggestion-card-icon" style="background: var(--primary-100); color: var(--primary-600);">
                                    <i class="fas fa-map-marked-alt"></i>
                                </div>
                                <div class="suggestion-card-content">
                                    <div class="suggestion-card-title">Paris em 7 dias</div>
                                    <div class="suggestion-card-desc">Roteiro popular para primeira visita</div>
                                </div>
                            </div>
                            <div class="suggestion-card">
                                <div class="suggestion-card-icon" style="background: var(--secondary-100); color: var(--secondary-600);">
                                    <i class="fas fa-euro-sign"></i>
                                </div>
                                <div class="suggestion-card-content">
                                    <div class="suggestion-card-title">Melhor época: Abril-Junho</div>
                                    <div class="suggestion-card-desc">Clima agradável e menos turistas</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Atualiza timer inline
        this.startInlineTimer();
    },

    /**
     * Renderiza o stepper
     */
    renderStepper() {
        const steps = [
            { number: 1, title: 'Destino', subtitle: 'Para onde?' },
            { number: 2, title: 'Datas', subtitle: 'Quando?' },
            { number: 3, title: 'Viajantes', subtitle: 'Quem?' },
            { number: 4, title: 'Preferências', subtitle: 'Como?' }
        ];

        return steps.map((step, index) => {
            const isActive = step.number === this.currentStep;
            const isCompleted = step.number < this.currentStep;
            
            let html = `
                <div class="step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}">
                    <div class="step-number">
                        ${isCompleted ? '<i class="fas fa-check"></i>' : step.number}
                    </div>
                    <div class="step-info">
                        <div class="step-title">${step.title}</div>
                        <div class="step-subtitle">${step.subtitle}</div>
                    </div>
                </div>
            `;

            if (index < steps.length - 1) {
                html += `<div class="step-connector ${isCompleted ? 'completed' : ''}"></div>`;
            }

            return html;
        }).join('');
    },

    /**
     * Renderiza o passo atual
     */
    renderCurrentStep() {
        switch (this.currentStep) {
            case 1:
                return this.renderStep1();
            case 2:
                return this.renderStep2();
            case 3:
                return this.renderStep3();
            case 4:
                return this.renderStep4();
            default:
                return '';
        }
    },

    /**
     * Step 1: Destino
     */
    renderStep1() {
        return `
            <div class="form-section">
                <h3 class="form-section-title">
                    <i class="fas fa-map-marker-alt"></i>
                    Escolha seu Destino
                </h3>
                
                <div class="form-group">
                    <label class="form-label required">Para onde você quer ir?</label>
                    <div class="destination-picker">
                        <div class="input-icon-wrapper">
                            <i class="fas fa-search"></i>
                            <input type="text" 
                                   class="form-input" 
                                   id="destination-input"
                                   placeholder="Digite o destino (cidade, país...)"
                                   value="${this.formData.destination || ''}"
                                   autocomplete="off">
                        </div>
                        <div class="destination-suggestions" id="destination-suggestions">
                            ${POPULAR_DESTINATIONS.map(d => `
                                <div class="destination-item" data-destination="${d.name}, ${d.country}">
                                    <span style="font-size: 1.5rem;">${d.image}</span>
                                    <div class="destination-item-info">
                                        <div class="destination-item-name">${d.name}</div>
                                        <div class="destination-item-country">${d.country}</div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">Tipo de Viagem</label>
                    <div class="form-row">
                        <label class="form-check">
                            <input type="radio" name="tripType" value="leisure" ${this.formData.tripType === 'leisure' ? 'checked' : ''}>
                            <span class="form-check-label">Lazer</span>
                        </label>
                        <label class="form-check">
                            <input type="radio" name="tripType" value="business" ${this.formData.tripType === 'business' ? 'checked' : ''}>
                            <span class="form-check-label">Negócios</span>
                        </label>
                        <label class="form-check">
                            <input type="radio" name="tripType" value="adventure" ${this.formData.tripType === 'adventure' ? 'checked' : ''}>
                            <span class="form-check-label">Aventura</span>
                        </label>
                    </div>
                </div>
            </div>

            ${this.renderFormNavigation()}
        `;
    },

    /**
     * Step 2: Datas
     */
    renderStep2() {
        return `
            <div class="form-section">
                <h3 class="form-section-title">
                    <i class="fas fa-calendar-alt"></i>
                    Quando você pretende viajar?
                </h3>
                
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label required">Data de Ida</label>
                        <input type="date" 
                               class="form-input" 
                               id="start-date"
                               value="${this.formData.startDate || ''}"
                               min="${new Date().toISOString().split('T')[0]}">
                    </div>
                    <div class="form-group">
                        <label class="form-label required">Data de Volta</label>
                        <input type="date" 
                               class="form-input" 
                               id="end-date"
                               value="${this.formData.endDate || ''}"
                               min="${this.formData.startDate || new Date().toISOString().split('T')[0]}">
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">Flexibilidade de Datas</label>
                    <select class="form-input form-select" id="date-flexibility">
                        <option value="exact" ${this.formData.flexibility === 'exact' ? 'selected' : ''}>Datas exatas</option>
                        <option value="flexible-1" ${this.formData.flexibility === 'flexible-1' ? 'selected' : ''}>+/- 1 dia</option>
                        <option value="flexible-3" ${this.formData.flexibility === 'flexible-3' ? 'selected' : ''}>+/- 3 dias</option>
                        <option value="flexible-7" ${this.formData.flexibility === 'flexible-7' ? 'selected' : ''}>+/- 1 semana</option>
                    </select>
                </div>
            </div>

            ${this.renderFormNavigation()}
        `;
    },

    /**
     * Step 3: Viajantes
     */
    renderStep3() {
        return `
            <div class="form-section">
                <h3 class="form-section-title">
                    <i class="fas fa-users"></i>
                    Quem vai viajar?
                </h3>
                
                <div class="travelers-counter">
                    <div class="traveler-type">
                        <div class="traveler-type-label">Adultos</div>
                        <div class="traveler-type-desc">18 anos ou mais</div>
                    </div>
                    <div class="counter-controls">
                        <button class="counter-btn" data-action="decrease" data-target="adults" ${(this.formData.adults || 1) <= 1 ? 'disabled' : ''}>
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="counter-value" id="adults-count">${this.formData.adults || 1}</span>
                        <button class="counter-btn" data-action="increase" data-target="adults">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>

                <div class="travelers-counter">
                    <div class="traveler-type">
                        <div class="traveler-type-label">Crianças</div>
                        <div class="traveler-type-desc">2 a 17 anos</div>
                    </div>
                    <div class="counter-controls">
                        <button class="counter-btn" data-action="decrease" data-target="children" ${(this.formData.children || 0) <= 0 ? 'disabled' : ''}>
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="counter-value" id="children-count">${this.formData.children || 0}</span>
                        <button class="counter-btn" data-action="increase" data-target="children">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>

                <div class="travelers-counter">
                    <div class="traveler-type">
                        <div class="traveler-type-label">Bebês</div>
                        <div class="traveler-type-desc">Até 2 anos</div>
                    </div>
                    <div class="counter-controls">
                        <button class="counter-btn" data-action="decrease" data-target="infants" ${(this.formData.infants || 0) <= 0 ? 'disabled' : ''}>
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="counter-value" id="infants-count">${this.formData.infants || 0}</span>
                        <button class="counter-btn" data-action="increase" data-target="infants">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>

            ${this.renderFormNavigation()}
        `;
    },

    /**
     * Step 4: Preferências
     */
    renderStep4() {
        const preferences = Object.values(TRAVEL_PREFERENCES);
        const selectedPrefs = this.formData.preferences || [];

        return `
            <div class="form-section">
                <h3 class="form-section-title">
                    <i class="fas fa-heart"></i>
                    O que você gosta de fazer?
                </h3>
                
                <div class="preferences-grid">
                    ${preferences.map(pref => `
                        <div class="preference-item ${selectedPrefs.includes(pref.id) ? 'selected' : ''}" data-pref="${pref.id}">
                            <i class="fas ${pref.icon}"></i>
                            <span>${pref.label}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">
                    <i class="fas fa-wallet"></i>
                    Orçamento
                </h3>
                
                <div class="budget-slider-container">
                    <div class="budget-slider-header">
                        <span class="budget-label">Orçamento por pessoa</span>
                        <span class="budget-value" id="budget-display">R$ ${(this.formData.budget || 5000).toLocaleString()}</span>
                    </div>
                    <input type="range" 
                           class="budget-slider" 
                           id="budget-slider"
                           min="1000" 
                           max="50000" 
                           step="500"
                           value="${this.formData.budget || 5000}">
                    <div class="budget-range">
                        <span>R$ 1.000</span>
                        <span>R$ 50.000</span>
                    </div>
                </div>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">
                    <i class="fas fa-star"></i>
                    Classe de Hospedagem
                </h3>
                
                <div class="form-row">
                    <label class="form-check">
                        <input type="radio" name="hotelClass" value="economy" ${this.formData.hotelClass === 'economy' ? 'checked' : ''}>
                        <span class="form-check-label">Econômica</span>
                    </label>
                    <label class="form-check">
                        <input type="radio" name="hotelClass" value="standard" ${this.formData.hotelClass === 'standard' ? 'checked' : ''}>
                        <span class="form-check-label">Standard</span>
                    </label>
                    <label class="form-check">
                        <input type="radio" name="hotelClass" value="premium" ${this.formData.hotelClass === 'premium' ? 'checked' : ''}>
                        <span class="form-check-label">Premium</span>
                    </label>
                    <label class="form-check">
                        <input type="radio" name="hotelClass" value="luxury" ${this.formData.hotelClass === 'luxury' ? 'checked' : ''}>
                        <span class="form-check-label">Luxo</span>
                    </label>
                </div>
            </div>

            ${this.renderFormNavigation(true)}
        `;
    },

    /**
     * Renderiza navegação do formulário
     */
    renderFormNavigation(isLastStep = false) {
        return `
            <div class="form-navigation">
                <div class="form-nav-info">
                    Passo ${this.currentStep} de ${this.totalSteps}
                </div>
                <div class="form-nav-buttons">
                    ${this.currentStep > 1 ? `
                        <button class="btn btn-secondary" id="btn-prev-step">
                            <i class="fas fa-arrow-left"></i>
                            Voltar
                        </button>
                    ` : ''}
                    ${isLastStep ? `
                        <button class="btn btn-success" id="btn-finish">
                            <i class="fas fa-check"></i>
                            Criar Viagem
                        </button>
                    ` : `
                        <button class="btn btn-primary" id="btn-next-step">
                            Próximo
                            <i class="fas fa-arrow-right"></i>
                        </button>
                    `}
                </div>
            </div>
        `;
    },

    /**
     * Renderiza resumo
     */
    renderSummary() {
        return `
            <div class="summary-item">
                <div class="summary-item-icon">
                    <i class="fas fa-map-marker-alt"></i>
                </div>
                <div class="summary-item-content">
                    <div class="summary-item-label">Destino</div>
                    <div class="summary-item-value ${!this.formData.destination ? 'empty' : ''}">
                        ${this.formData.destination || 'Não definido'}
                    </div>
                </div>
            </div>
            <div class="summary-item">
                <div class="summary-item-icon">
                    <i class="fas fa-calendar"></i>
                </div>
                <div class="summary-item-content">
                    <div class="summary-item-label">Datas</div>
                    <div class="summary-item-value ${!this.formData.startDate ? 'empty' : ''}">
                        ${this.formData.startDate && this.formData.endDate ? 
                            `${Helpers.formatDate(this.formData.startDate)} - ${Helpers.formatDate(this.formData.endDate)}` : 
                            'Não definidas'}
                    </div>
                </div>
            </div>
            <div class="summary-item">
                <div class="summary-item-icon">
                    <i class="fas fa-users"></i>
                </div>
                <div class="summary-item-content">
                    <div class="summary-item-label">Viajantes</div>
                    <div class="summary-item-value">
                        ${this.getTravelersText()}
                    </div>
                </div>
            </div>
            <div class="summary-item">
                <div class="summary-item-icon">
                    <i class="fas fa-wallet"></i>
                </div>
                <div class="summary-item-content">
                    <div class="summary-item-label">Orçamento</div>
                    <div class="summary-item-value ${!this.formData.budget ? 'empty' : ''}">
                        ${this.formData.budget ? Helpers.formatCurrency(this.formData.budget) : 'Não definido'}
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Obtém texto de viajantes
     */
    getTravelersText() {
        const adults = this.formData.adults || 1;
        const children = this.formData.children || 0;
        const infants = this.formData.infants || 0;

        let text = `${adults} adulto${adults > 1 ? 's' : ''}`;
        if (children > 0) text += `, ${children} criança${children > 1 ? 's' : ''}`;
        if (infants > 0) text += `, ${infants} bebê${infants > 1 ? 's' : ''}`;

        return text;
    },

    /**
     * Inicia timer inline
     */
    startInlineTimer() {
        const timerDisplay = document.getElementById('inline-timer');
        if (!timerDisplay) return;

        setInterval(() => {
            if (Timer.isRunning) {
                timerDisplay.textContent = Timer.getFormattedTime();
            }
        }, 1000);
    },

    /**
     * Bindear eventos
     */
    bindEvents() {
        const page = document.getElementById('page-planning');

        // Navegação
        page.addEventListener('click', (e) => {
            if (e.target.closest('#btn-next-step')) {
                this.nextStep();
            } else if (e.target.closest('#btn-prev-step')) {
                this.prevStep();
            } else if (e.target.closest('#btn-finish')) {
                this.finishPlanning();
            }
        });

        // Destination input
        const destInput = page.querySelector('#destination-input');
        const destSuggestions = page.querySelector('#destination-suggestions');

        destInput?.addEventListener('focus', () => {
            destSuggestions?.classList.add('active');
        });

        destInput?.addEventListener('blur', () => {
            setTimeout(() => destSuggestions?.classList.remove('active'), 200);
        });

        destInput?.addEventListener('input', (e) => {
            this.formData.destination = e.target.value;
            this.updateSummary();
        });

        // Destination selection
        page.querySelectorAll('.destination-item').forEach(item => {
            item.addEventListener('click', () => {
                const dest = item.dataset.destination;
                if (destInput) destInput.value = dest;
                this.formData.destination = dest;
                destSuggestions?.classList.remove('active');
                this.updateSummary();
            });
        });

        // Dates
        page.querySelector('#start-date')?.addEventListener('change', (e) => {
            this.formData.startDate = e.target.value;
            this.updateSummary();
        });

        page.querySelector('#end-date')?.addEventListener('change', (e) => {
            this.formData.endDate = e.target.value;
            this.updateSummary();
        });

        // Counter buttons
        page.querySelectorAll('.counter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                const target = btn.dataset.target;
                this.updateCounter(target, action);
            });
        });

        // Preferences
        page.querySelectorAll('.preference-item').forEach(item => {
            item.addEventListener('click', () => {
                item.classList.toggle('selected');
                const prefId = item.dataset.pref;
                if (!this.formData.preferences) this.formData.preferences = [];
                
                if (item.classList.contains('selected')) {
                    this.formData.preferences.push(prefId);
                } else {
                    this.formData.preferences = this.formData.preferences.filter(p => p !== prefId);
                }
            });
        });

        // Budget slider
        page.querySelector('#budget-slider')?.addEventListener('input', (e) => {
            this.formData.budget = parseInt(e.target.value);
            page.querySelector('#budget-display').textContent = `R$ ${this.formData.budget.toLocaleString()}`;
            this.updateSummary();
        });

        // Radio buttons
        page.querySelectorAll('input[name="tripType"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.formData.tripType = e.target.value;
            });
        });

        page.querySelectorAll('input[name="hotelClass"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.formData.hotelClass = e.target.value;
            });
        });
    },

    /**
     * Atualiza contador de viajantes
     */
    updateCounter(target, action) {
        const key = target;
        const min = key === 'adults' ? 1 : 0;
        const max = 10;

        if (!this.formData[key]) {
            this.formData[key] = key === 'adults' ? 1 : 0;
        }

        if (action === 'increase' && this.formData[key] < max) {
            this.formData[key]++;
        } else if (action === 'decrease' && this.formData[key] > min) {
            this.formData[key]--;
        }

        // Re-render step to update UI
        this.render();
        this.bindEvents();
    },

    /**
     * Atualiza resumo
     */
    updateSummary() {
        const summaryContainer = document.querySelector('.planning-summary');
        if (summaryContainer) {
            summaryContainer.innerHTML = `
                <h4 class="summary-title">Resumo da Viagem</h4>
                ${this.renderSummary()}
            `;
        }
    },

    /**
     * Próximo passo
     */
    nextStep() {
        if (this.validateCurrentStep()) {
            this.currentStep++;
            this.render();
            this.bindEvents();
        }
    },

    /**
     * Passo anterior
     */
    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.render();
            this.bindEvents();
        }
    },

    /**
     * Valida passo atual
     */
    validateCurrentStep() {
        switch (this.currentStep) {
            case 1:
                if (!this.formData.destination) {
                    Toast.warning('Campo obrigatório', 'Por favor, escolha um destino');
                    return false;
                }
                break;
            case 2:
                if (!this.formData.startDate || !this.formData.endDate) {
                    Toast.warning('Campos obrigatórios', 'Por favor, defina as datas da viagem');
                    return false;
                }
                if (new Date(this.formData.endDate) <= new Date(this.formData.startDate)) {
                    Toast.warning('Datas inválidas', 'A data de volta deve ser posterior à data de ida');
                    return false;
                }
                break;
        }
        return true;
    },

    /**
     * Finaliza planejamento
     */
    async finishPlanning() {
        if (!this.validateCurrentStep()) return;

        // Para o timer e salva o tempo
        const planningTime = await Timer.save();

        // Cria a viagem
        const tripData = {
            ...this.formData,
            planningTime
        };

        const response = await API.createTrip(tripData);
        
        if (response.success) {
            Toast.success(MESSAGES.SUCCESS.TRIP_CREATED);
            
            // Mostra NPS após criar viagem
            setTimeout(() => {
                NPSFeedback.show('planning');
            }, 1000);

            // Navega para o dashboard
            App.navigateTo('dashboard');
        } else {
            Toast.error('Erro', 'Não foi possível criar a viagem');
        }

        // Reseta formulário
        this.currentStep = 1;
        this.formData = {};
    }
};

// Exporta para uso global
window.PlanningPage = PlanningPage;
