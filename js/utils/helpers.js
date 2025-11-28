/* =====================================================
   HELPERS - TripPlan
   Funções utilitárias gerais
   ===================================================== */

const Helpers = {
    /**
     * Formata uma data para o padrão brasileiro
     */
    formatDate(date, options = {}) {
        const d = new Date(date);
        const defaultOptions = { 
            day: '2-digit', 
            month: 'short', 
            year: 'numeric',
            ...options 
        };
        return d.toLocaleDateString('pt-BR', defaultOptions);
    },

    /**
     * Formata hora
     */
    formatTime(date) {
        const d = new Date(date);
        return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    },

    /**
     * Formata data e hora
     */
    formatDateTime(date) {
        return `${this.formatDate(date)} às ${this.formatTime(date)}`;
    },

    /**
     * Formata duração em horas e minutos
     */
    formatDuration(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        if (hours === 0) return `${mins}min`;
        if (mins === 0) return `${hours}h`;
        return `${hours}h ${mins}min`;
    },

    /**
     * Formata valor monetário
     */
    formatCurrency(value, currency = 'BRL') {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency
        }).format(value);
    },

    /**
     * Calcula a diferença em dias entre duas datas
     */
    daysBetween(date1, date2) {
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        const diffTime = Math.abs(d2 - d1);
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    },

    /**
     * Gera um ID único
     */
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    /**
     * Debounce function
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * Throttle function
     */
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    /**
     * Capitaliza primeira letra
     */
    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },

    /**
     * Trunca texto
     */
    truncate(str, length = 50) {
        if (str.length <= length) return str;
        return str.substr(0, length) + '...';
    },

    /**
     * Obtém iniciais do nome
     */
    getInitials(name) {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .substr(0, 2);
    },

    /**
     * Verifica se está online
     */
    isOnline() {
        return navigator.onLine;
    },

    /**
     * Gera cor aleatória baseada em string
     */
    stringToColor(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }
        const colors = [
            '#4F46E5', '#0D9488', '#DC2626', '#D97706', 
            '#059669', '#7C3AED', '#DB2777', '#2563EB'
        ];
        return colors[Math.abs(hash) % colors.length];
    },

    /**
     * Formata tamanho de arquivo
     */
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    },

    /**
     * Verifica se duas datas são o mesmo dia
     */
    isSameDay(date1, date2) {
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        return d1.toDateString() === d2.toDateString();
    },

    /**
     * Verifica se a data é hoje
     */
    isToday(date) {
        return this.isSameDay(date, new Date());
    },

    /**
     * Adiciona dias a uma data
     */
    addDays(date, days) {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    },

    /**
     * Obtém nome do dia da semana
     */
    getDayName(date) {
        const d = new Date(date);
        return d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
    },

    /**
     * Obtém nome do mês
     */
    getMonthName(date) {
        const d = new Date(date);
        return d.toLocaleDateString('pt-BR', { month: 'long' });
    },

    /**
     * Escapa HTML
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    /**
     * Deep clone de objeto
     */
    deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    },

    /**
     * Verifica se objeto está vazio
     */
    isEmpty(obj) {
        if (obj === null || obj === undefined) return true;
        if (Array.isArray(obj)) return obj.length === 0;
        if (typeof obj === 'object') return Object.keys(obj).length === 0;
        if (typeof obj === 'string') return obj.trim() === '';
        return false;
    },

    /**
     * Agrupa array por chave
     */
    groupBy(array, key) {
        return array.reduce((result, item) => {
            const keyValue = typeof key === 'function' ? key(item) : item[key];
            (result[keyValue] = result[keyValue] || []).push(item);
            return result;
        }, {});
    },

    /**
     * Ordena array de objetos
     */
    sortBy(array, key, order = 'asc') {
        return [...array].sort((a, b) => {
            const valA = typeof key === 'function' ? key(a) : a[key];
            const valB = typeof key === 'function' ? key(b) : b[key];
            if (order === 'asc') {
                return valA > valB ? 1 : -1;
            }
            return valA < valB ? 1 : -1;
        });
    },

    /**
     * Calcula tempo relativo
     */
    timeAgo(date) {
        const now = new Date();
        const d = new Date(date);
        const seconds = Math.floor((now - d) / 1000);

        const intervals = {
            ano: 31536000,
            mês: 2592000,
            semana: 604800,
            dia: 86400,
            hora: 3600,
            minuto: 60
        };

        for (const [unit, secondsInUnit] of Object.entries(intervals)) {
            const interval = Math.floor(seconds / secondsInUnit);
            if (interval >= 1) {
                const plural = interval > 1 ? (unit === 'mês' ? 'es' : 's') : '';
                return `há ${interval} ${unit}${plural}`;
            }
        }
        return 'agora mesmo';
    },

    /**
     * Valida email
     */
    isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    /**
     * Gera range de datas
     */
    getDateRange(startDate, endDate) {
        const dates = [];
        let currentDate = new Date(startDate);
        const end = new Date(endDate);

        while (currentDate <= end) {
            dates.push(new Date(currentDate));
            currentDate.setDate(currentDate.getDate() + 1);
        }
        return dates;
    },

    /**
     * Verifica se há conflito de horários
     */
    hasTimeConflict(event1, event2) {
        const start1 = new Date(event1.startTime);
        const end1 = new Date(event1.endTime);
        const start2 = new Date(event2.startTime);
        const end2 = new Date(event2.endTime);

        return start1 < end2 && start2 < end1;
    }
};

// Exporta para uso global
window.Helpers = Helpers;
