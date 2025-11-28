/* =====================================================
   FEEDBACK PAGE - TripPlan
   Sistema de coleta de feedback (NPS e Survey)
   ===================================================== */

const FeedbackPage = {
    /**
     * Inicializa a página
     */
    init() {
        this.render();
        this.bindEvents();
    },

    /**
     * Renderiza a página
     */
    render() {
        const page = document.getElementById('page-feedback');
        const stats = this.calculateStats();

        page.innerHTML = `
            <div class="page-header">
                <div class="page-header-content">
                    <h1>Feedback</h1>
                    <p>Sua opinião nos ajuda a melhorar o TripPlan</p>
                </div>
            </div>

            <!-- Time Comparison (Hipótese 1 - Tempo de Planejamento) -->
            <div class="time-comparison">
                <h3 class="time-comparison-title">
                    <i class="fas fa-clock"></i>
                    Comparação de Tempo de Planejamento
                </h3>
                <div class="time-bars">
                    <div class="time-bar-item">
                        <span class="time-bar-label">Método Tradicional</span>
                        <div class="time-bar-container">
                            <div class="time-bar-fill traditional" style="width: 100%">
                                4-6 horas
                            </div>
                        </div>
                    </div>
                    <div class="time-bar-item">
                        <span class="time-bar-label">Com TripPlan</span>
                        <div class="time-bar-container">
                            <div class="time-bar-fill app" style="width: 25%">
                                ~1 hora
                            </div>
                        </div>
                    </div>
                </div>
                <div class="time-savings">
                    <i class="fas fa-trophy time-savings-icon"></i>
                    <span class="time-savings-text">Você economiza em média</span>
                    <span class="time-savings-value">75% do tempo</span>
                </div>
            </div>

            <!-- Stress Survey -->
            <div class="stress-survey" style="margin-top: var(--spacing-6);">
                <h3 class="stress-survey-title">
                    Como está seu nível de estresse ao planejar viagens?
                </h3>
                <div class="stress-scale">
                    ${[1, 2, 3, 4, 5].map(level => `
                        <div class="stress-level" data-level="${level}">
                            <span class="stress-emoji">${this.getStressEmoji(level)}</span>
                            <span class="stress-value">${level}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="stress-labels">
                    <span>Muito relaxado</span>
                    <span>Muito estressado</span>
                </div>
            </div>

            <!-- Inline Feedback Examples -->
            <div style="margin-top: var(--spacing-6); display: grid; gap: var(--spacing-4);">
                <div class="inline-feedback">
                    <span class="inline-feedback-question">O planejamento foi fácil e intuitivo?</span>
                    <div class="inline-feedback-options">
                        <button class="inline-feedback-btn positive" data-response="yes">
                            👍
                        </button>
                        <button class="inline-feedback-btn negative" data-response="no">
                            👎
                        </button>
                    </div>
                </div>

                <div class="inline-feedback">
                    <span class="inline-feedback-question">A sincronização de horários foi útil?</span>
                    <div class="inline-feedback-options">
                        <button class="inline-feedback-btn positive" data-response="yes">
                            👍
                        </button>
                        <button class="inline-feedback-btn negative" data-response="no">
                            👎
                        </button>
                    </div>
                </div>

                <div class="inline-feedback">
                    <span class="inline-feedback-question">O modo offline atendeu suas necessidades?</span>
                    <div class="inline-feedback-options">
                        <button class="inline-feedback-btn positive" data-response="yes">
                            👍
                        </button>
                        <button class="inline-feedback-btn negative" data-response="no">
                            👎
                        </button>
                    </div>
                </div>
            </div>

            <!-- CTA Buttons -->
            <div style="margin-top: var(--spacing-6); display: flex; gap: var(--spacing-4);">
                <button class="btn btn-primary btn-lg" id="btn-open-nps">
                    <i class="fas fa-star"></i>
                    Avaliar TripPlan
                </button>
                <button class="btn btn-secondary btn-lg" id="btn-open-survey">
                    <i class="fas fa-clipboard-list"></i>
                    Pesquisa Completa
                </button>
            </div>
        `;
    },

    /**
     * Obtém emoji de estresse
     */
    getStressEmoji(level) {
        const emojis = ['😌', '🙂', '😐', '😟', '😫'];
        return emojis[level - 1];
    },

    /**
     * Calcula estatísticas
     */
    calculateStats() {
        const feedbacks = Storage.getFeedbacks();
        return {
            total: feedbacks.length,
            nps: feedbacks.filter(f => f.type === 'nps'),
            surveys: feedbacks.filter(f => f.type === 'survey')
        };
    },

    /**
     * Bindear eventos
     */
    bindEvents() {
        const page = document.getElementById('page-feedback');

        // Stress level
        page.querySelectorAll('.stress-level').forEach(level => {
            level.addEventListener('click', (e) => {
                page.querySelectorAll('.stress-level').forEach(l => l.classList.remove('selected'));
                e.currentTarget.classList.add('selected');
                
                const value = e.currentTarget.dataset.level;
                Toast.success('Obrigado!', 'Seu feedback foi registrado.');
                
                Storage.saveFeedback({
                    type: 'stress',
                    value: parseInt(value)
                });
            });
        });

        // Inline feedback
        page.querySelectorAll('.inline-feedback-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const container = e.currentTarget.closest('.inline-feedback');
                container.querySelectorAll('.inline-feedback-btn').forEach(b => b.classList.remove('selected'));
                e.currentTarget.classList.add('selected');
                
                Toast.success('Obrigado!', 'Feedback registrado.');
            });
        });

        // Open NPS
        page.querySelector('#btn-open-nps')?.addEventListener('click', () => {
            NPSFeedback.show('general');
        });

        // Open Survey
        page.querySelector('#btn-open-survey')?.addEventListener('click', () => {
            SurveyFeedback.show();
        });
    }
};

/* =====================================================
   NPS FEEDBACK MODAL
   ===================================================== */

const NPSFeedback = {
    currentQuestion: null,

    /**
     * Mostra o modal de NPS
     */
    show(questionType = 'general') {
        this.currentQuestion = NPS_QUESTIONS[questionType.toUpperCase()] || NPS_QUESTIONS.GENERAL;
        
        const modal = Modal.create({
            id: 'nps-modal',
            size: 'default',
            closable: true,
            content: this.renderContent(),
            onClose: () => this.handleClose()
        });

        modal.open();
        this.bindModalEvents();
    },

    /**
     * Renderiza conteúdo do modal
     */
    renderContent() {
        return `
            <div class="nps-modal-content">
                <div class="nps-header">
                    <div class="nps-icon">
                        <i class="fas fa-star"></i>
                    </div>
                    <div class="nps-title">Avalie sua Experiência</div>
                    <div class="nps-subtitle">Sua opinião é muito importante para nós</div>
                </div>
                <div class="nps-body">
                    <div class="nps-question">
                        <div class="nps-question-text">${this.currentQuestion.question}</div>
                        <div class="nps-question-context">${this.currentQuestion.context}</div>
                    </div>
                    
                    <div class="nps-scale">
                        ${[0,1,2,3,4,5,6,7,8,9,10].map(score => `
                            <button class="nps-score-btn ${this.getScoreClass(score)}" data-score="${score}">
                                ${score}
                            </button>
                        `).join('')}
                    </div>
                    <div class="nps-scale-labels">
                        <span>Não recomendaria</span>
                        <span>Recomendaria muito</span>
                    </div>

                    <div class="feedback-form" id="nps-comment-form" style="display: none;">
                        <textarea class="feedback-textarea" 
                                  id="nps-comment" 
                                  placeholder="Conte-nos mais sobre sua experiência (opcional)"></textarea>
                        <div class="feedback-tags">
                            ${FEEDBACK_TAGS.map(tag => `
                                <span class="feedback-tag" data-tag="${tag}">${tag}</span>
                            `).join('')}
                        </div>
                    </div>

                    <button class="btn btn-primary btn-block" id="nps-submit" style="margin-top: var(--spacing-4); display: none;">
                        Enviar Avaliação
                    </button>
                </div>
            </div>
        `;
    },

    /**
     * Obtém classe CSS baseada no score
     */
    getScoreClass(score) {
        if (score <= 6) return 'detractor';
        if (score <= 8) return 'passive';
        return 'promoter';
    },

    /**
     * Bindear eventos do modal
     */
    bindModalEvents() {
        const modal = document.getElementById('nps-modal');
        if (!modal) return;

        let selectedScore = null;
        const selectedTags = [];

        // Score buttons
        modal.querySelectorAll('.nps-score-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                modal.querySelectorAll('.nps-score-btn').forEach(b => b.classList.remove('selected'));
                e.currentTarget.classList.add('selected');
                selectedScore = parseInt(e.currentTarget.dataset.score);

                // Show comment form
                modal.querySelector('#nps-comment-form').style.display = 'block';
                modal.querySelector('#nps-submit').style.display = 'block';
            });
        });

        // Tags
        modal.querySelectorAll('.feedback-tag').forEach(tag => {
            tag.addEventListener('click', (e) => {
                e.currentTarget.classList.toggle('selected');
                const tagValue = e.currentTarget.dataset.tag;
                
                if (e.currentTarget.classList.contains('selected')) {
                    selectedTags.push(tagValue);
                } else {
                    const index = selectedTags.indexOf(tagValue);
                    if (index > -1) selectedTags.splice(index, 1);
                }
            });
        });

        // Submit
        modal.querySelector('#nps-submit')?.addEventListener('click', async () => {
            const comment = modal.querySelector('#nps-comment')?.value || '';
            
            await API.submitNPS({
                questionId: this.currentQuestion.id,
                score: selectedScore,
                comment,
                tags: selectedTags
            });

            this.showThankYou();
        });
    },

    /**
     * Mostra tela de agradecimento
     */
    showThankYou() {
        const modal = document.getElementById('nps-modal');
        if (!modal) return;

        const content = modal.querySelector('.modal-body');
        content.innerHTML = `
            <div class="thank-you-screen">
                <div class="thank-you-icon">
                    <i class="fas fa-heart"></i>
                </div>
                <div class="thank-you-title">Obrigado!</div>
                <div class="thank-you-message">
                    Sua avaliação nos ajuda a melhorar cada vez mais o TripPlan.
                </div>
                <div class="thank-you-reward">
                    <i class="fas fa-gift"></i>
                    Você ganhou 50 pontos de fidelidade!
                </div>
            </div>
        `;

        setTimeout(() => {
            Modal.close('nps-modal');
        }, 3000);
    },

    /**
     * Handle close
     */
    handleClose() {
        // Could track abandonment here
    }
};

/* =====================================================
   SURVEY FEEDBACK MODAL
   ===================================================== */

const SurveyFeedback = {
    currentStep: 0,
    answers: {},

    /**
     * Mostra a pesquisa
     */
    show() {
        this.currentStep = 0;
        this.answers = {};

        const modal = Modal.create({
            id: 'survey-modal',
            size: 'large',
            closable: true,
            content: this.renderContent()
        });

        modal.open();
        this.bindModalEvents();
    },

    /**
     * Renderiza conteúdo
     */
    renderContent() {
        const question = SURVEY_QUESTIONS[this.currentStep];
        const progress = ((this.currentStep + 1) / SURVEY_QUESTIONS.length) * 100;

        return `
            <div class="survey-modal-content">
                <div class="survey-progress">
                    <div class="survey-progress-header">
                        <span class="survey-progress-step">Pergunta ${this.currentStep + 1}</span>
                        <span class="survey-progress-count">${this.currentStep + 1} de ${SURVEY_QUESTIONS.length}</span>
                    </div>
                    <div class="survey-progress-bar">
                        <div class="survey-progress-fill" style="width: ${progress}%"></div>
                    </div>
                </div>
                <div class="survey-body">
                    ${this.renderQuestion(question)}
                </div>
                <div class="modal-footer">
                    ${this.currentStep > 0 ? `
                        <button class="btn btn-secondary" id="survey-prev">
                            <i class="fas fa-arrow-left"></i>
                            Anterior
                        </button>
                    ` : '<div></div>'}
                    ${this.currentStep < SURVEY_QUESTIONS.length - 1 ? `
                        <button class="btn btn-primary" id="survey-next">
                            Próximo
                            <i class="fas fa-arrow-right"></i>
                        </button>
                    ` : `
                        <button class="btn btn-success" id="survey-finish">
                            <i class="fas fa-check"></i>
                            Finalizar
                        </button>
                    `}
                </div>
            </div>
        `;
    },

    /**
     * Renderiza pergunta
     */
    renderQuestion(question) {
        let html = `
            <div class="survey-question">
                <span class="survey-question-number">${question.id}</span>
                <span class="survey-question-text">${question.question}</span>
            </div>
        `;

        switch (question.type) {
            case 'rating':
                html += `
                    <div class="survey-rating-scale">
                        ${question.options.map(opt => `
                            <div class="rating-option ${this.answers[question.id] === opt.value ? 'selected' : ''}" 
                                 data-value="${opt.value}">
                                <div class="rating-icon">${opt.emoji}</div>
                                <span class="rating-label">${opt.label}</span>
                            </div>
                        `).join('')}
                    </div>
                `;
                break;

            case 'choice':
                html += `
                    <div class="survey-options">
                        ${question.options.map(opt => `
                            <div class="survey-option ${this.answers[question.id] === opt.value ? 'selected' : ''}" 
                                 data-value="${opt.value}">
                                <div class="survey-option-radio"></div>
                                <span class="survey-option-text">${opt.label}</span>
                            </div>
                        `).join('')}
                    </div>
                `;
                break;

            case 'text':
                html += `
                    <textarea class="feedback-textarea" 
                              id="survey-text-answer"
                              placeholder="${question.placeholder}">${this.answers[question.id] || ''}</textarea>
                `;
                break;
        }

        return html;
    },

    /**
     * Bindear eventos
     */
    bindModalEvents() {
        const modal = document.getElementById('survey-modal');
        if (!modal) return;

        const question = SURVEY_QUESTIONS[this.currentStep];

        // Rating options
        modal.querySelectorAll('.rating-option').forEach(opt => {
            opt.addEventListener('click', (e) => {
                modal.querySelectorAll('.rating-option').forEach(o => o.classList.remove('selected'));
                e.currentTarget.classList.add('selected');
                this.answers[question.id] = parseInt(e.currentTarget.dataset.value);
            });
        });

        // Choice options
        modal.querySelectorAll('.survey-option').forEach(opt => {
            opt.addEventListener('click', (e) => {
                modal.querySelectorAll('.survey-option').forEach(o => o.classList.remove('selected'));
                e.currentTarget.classList.add('selected');
                this.answers[question.id] = e.currentTarget.dataset.value;
            });
        });

        // Text input
        modal.querySelector('#survey-text-answer')?.addEventListener('input', (e) => {
            this.answers[question.id] = e.target.value;
        });

        // Navigation
        modal.querySelector('#survey-prev')?.addEventListener('click', () => this.prevStep());
        modal.querySelector('#survey-next')?.addEventListener('click', () => this.nextStep());
        modal.querySelector('#survey-finish')?.addEventListener('click', () => this.finish());
    },

    /**
     * Próximo passo
     */
    nextStep() {
        if (this.currentStep < SURVEY_QUESTIONS.length - 1) {
            this.currentStep++;
            this.updateModal();
        }
    },

    /**
     * Passo anterior
     */
    prevStep() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.updateModal();
        }
    },

    /**
     * Atualiza modal
     */
    updateModal() {
        const modal = document.getElementById('survey-modal');
        if (!modal) return;

        const body = modal.querySelector('.modal-body');
        body.innerHTML = this.renderContent();
        this.bindModalEvents();
    },

    /**
     * Finaliza pesquisa
     */
    async finish() {
        await API.submitSurvey(this.answers);

        const modal = document.getElementById('survey-modal');
        const body = modal.querySelector('.modal-body');

        body.innerHTML = `
            <div class="thank-you-screen">
                <div class="thank-you-icon">
                    <i class="fas fa-check"></i>
                </div>
                <div class="thank-you-title">Pesquisa Concluída!</div>
                <div class="thank-you-message">
                    Muito obrigado por compartilhar sua experiência conosco.
                    Suas respostas nos ajudam a criar um produto melhor para você.
                </div>
                <div class="thank-you-reward">
                    <i class="fas fa-gift"></i>
                    Você ganhou 100 pontos de fidelidade!
                </div>
            </div>
        `;

        setTimeout(() => {
            Modal.close('survey-modal');
        }, 4000);
    }
};

// Exporta para uso global
window.FeedbackPage = FeedbackPage;
window.NPSFeedback = NPSFeedback;
window.SurveyFeedback = SurveyFeedback;
