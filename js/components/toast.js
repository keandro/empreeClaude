/* =====================================================
   TOAST - TripPlan
   Sistema de notificações toast
   ===================================================== */

const Toast = {
    container: null,
    queue: [],
    isShowing: false,

    /**
     * Inicializa o container de toasts
     */
    init() {
        this.container = document.getElementById('toast-container');
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.id = 'toast-container';
            this.container.className = 'toast-container';
            document.body.appendChild(this.container);
        }
    },

    /**
     * Mostra um toast
     */
    show(options = {}) {
        const {
            type = 'info',
            title = '',
            message = '',
            duration = 4000,
            closable = true
        } = options;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icons = {
            success: 'fa-check',
            error: 'fa-times',
            warning: 'fa-exclamation',
            info: 'fa-info'
        };

        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fas ${icons[type]}"></i>
            </div>
            <div class="toast-content">
                ${title ? `<div class="toast-title">${title}</div>` : ''}
                ${message ? `<div class="toast-message">${message}</div>` : ''}
            </div>
            ${closable ? `
                <button class="toast-close" aria-label="Fechar">
                    <i class="fas fa-times"></i>
                </button>
            ` : ''}
        `;

        if (closable) {
            toast.querySelector('.toast-close').addEventListener('click', () => {
                this.hide(toast);
            });
        }

        this.container.appendChild(toast);

        // Auto-hide
        setTimeout(() => {
            this.hide(toast);
        }, duration);

        return toast;
    },

    /**
     * Esconde um toast
     */
    hide(toast) {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    },

    /**
     * Toast de sucesso
     */
    success(title, message) {
        return this.show({ type: 'success', title, message });
    },

    /**
     * Toast de erro
     */
    error(title, message) {
        return this.show({ type: 'error', title, message, duration: 6000 });
    },

    /**
     * Toast de aviso
     */
    warning(title, message) {
        return this.show({ type: 'warning', title, message });
    },

    /**
     * Toast de informação
     */
    info(title, message) {
        return this.show({ type: 'info', title, message });
    }
};

// Adiciona animação de saída
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
`;
document.head.appendChild(style);

// Inicializa quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => Toast.init());

// Exporta para uso global
window.Toast = Toast;
