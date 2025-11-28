/* =====================================================
   TIMER - TripPlan
   Timer para medir tempo de planejamento (Hipótese 1)
   ===================================================== */

const Timer = {
    startTime: null,
    elapsedTime: 0,
    timerInterval: null,
    isRunning: false,
    tripId: null,

    /**
     * Inicializa o timer
     */
    init() {
        this.display = document.getElementById('timer-display');
        this.container = document.getElementById('planning-timer');
    },

    /**
     * Inicia o timer
     */
    start(tripId = null) {
        if (this.isRunning) return;
        
        this.tripId = tripId;
        this.startTime = Date.now() - this.elapsedTime;
        this.isRunning = true;
        
        this.timerInterval = setInterval(() => {
            this.elapsedTime = Date.now() - this.startTime;
            this.updateDisplay();
        }, 1000);

        this.show();
    },

    /**
     * Para o timer
     */
    stop() {
        if (!this.isRunning) return;
        
        clearInterval(this.timerInterval);
        this.isRunning = false;
        this.elapsedTime = Date.now() - this.startTime;
        
        return this.getElapsedSeconds();
    },

    /**
     * Pausa o timer
     */
    pause() {
        if (!this.isRunning) return;
        
        clearInterval(this.timerInterval);
        this.isRunning = false;
        this.elapsedTime = Date.now() - this.startTime;
    },

    /**
     * Continua o timer
     */
    resume() {
        if (this.isRunning) return;
        this.start(this.tripId);
    },

    /**
     * Reseta o timer
     */
    reset() {
        this.stop();
        this.elapsedTime = 0;
        this.startTime = null;
        this.tripId = null;
        this.updateDisplay();
        this.hide();
    },

    /**
     * Atualiza o display do timer
     */
    updateDisplay() {
        if (!this.display) return;
        this.display.textContent = this.formatTime(this.elapsedTime);
    },

    /**
     * Formata o tempo em HH:MM:SS
     */
    formatTime(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        return [hours, minutes, seconds]
            .map(val => val.toString().padStart(2, '0'))
            .join(':');
    },

    /**
     * Obtém tempo em segundos
     */
    getElapsedSeconds() {
        return Math.floor(this.elapsedTime / 1000);
    },

    /**
     * Obtém tempo formatado
     */
    getFormattedTime() {
        return this.formatTime(this.elapsedTime);
    },

    /**
     * Mostra o timer
     */
    show() {
        if (this.container) {
            this.container.classList.remove('hidden');
        }
    },

    /**
     * Esconde o timer
     */
    hide() {
        if (this.container) {
            this.container.classList.add('hidden');
        }
    },

    /**
     * Salva o tempo de planejamento
     */
    async save() {
        const seconds = this.stop();
        
        if (this.tripId && seconds > 0) {
            await API.savePlanningTime(this.tripId, seconds);
            
            Toast.success(
                'Tempo registrado!',
                `Você levou ${this.getFormattedTime()} para planejar esta viagem.`
            );
        }

        return seconds;
    },

    /**
     * Verifica se o timer está rodando
     */
    getIsRunning() {
        return this.isRunning;
    }
};

// Inicializa quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => Timer.init());

// Exporta para uso global
window.Timer = Timer;
