/* =====================================================
   MODAL - TripPlan
   Sistema de modais
   ===================================================== */

const Modal = {
    activeModals: [],

    /**
     * Abre um modal
     */
    open(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return null;

        modal.classList.remove('hidden');
        this.activeModals.push(modalId);
        document.body.style.overflow = 'hidden';

        // Fecha ao clicar no overlay
        const overlay = modal.querySelector('.modal-overlay');
        if (overlay) {
            overlay.addEventListener('click', () => this.close(modalId));
        }

        // Fecha com ESC
        this.handleEscape = (e) => {
            if (e.key === 'Escape') {
                this.close(modalId);
            }
        };
        document.addEventListener('keydown', this.handleEscape);

        return modal;
    },

    /**
     * Fecha um modal
     */
    close(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        modal.classList.add('hidden');
        this.activeModals = this.activeModals.filter(id => id !== modalId);
        
        if (this.activeModals.length === 0) {
            document.body.style.overflow = '';
        }

        document.removeEventListener('keydown', this.handleEscape);
    },

    /**
     * Fecha todos os modais
     */
    closeAll() {
        this.activeModals.forEach(id => this.close(id));
    },

    /**
     * Cria um modal dinâmico
     */
    create(options = {}) {
        const {
            id = 'dynamic-modal-' + Date.now(),
            title = '',
            content = '',
            size = 'default',
            closable = true,
            footer = null,
            onClose = null
        } = options;

        const modal = document.createElement('div');
        modal.id = id;
        modal.className = 'modal hidden';

        const sizeClass = size === 'large' ? 'modal-lg' : size === 'small' ? 'modal-sm' : '';

        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content ${sizeClass}">
                ${title || closable ? `
                    <div class="modal-header">
                        <h3 class="modal-title">${title}</h3>
                        ${closable ? `
                            <button class="modal-close" aria-label="Fechar">
                                <i class="fas fa-times"></i>
                            </button>
                        ` : ''}
                    </div>
                ` : ''}
                <div class="modal-body">
                    ${content}
                </div>
                ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
            </div>
        `;

        document.getElementById('modals-container').appendChild(modal);

        if (closable) {
            modal.querySelector('.modal-close')?.addEventListener('click', () => {
                this.close(id);
                if (onClose) onClose();
            });
        }

        return {
            id,
            element: modal,
            open: () => this.open(id),
            close: () => {
                this.close(id);
                if (onClose) onClose();
            },
            destroy: () => {
                this.close(id);
                modal.remove();
            }
        };
    },

    /**
     * Modal de confirmação
     */
    confirm(options = {}) {
        return new Promise((resolve) => {
            const {
                title = 'Confirmar',
                message = 'Tem certeza que deseja continuar?',
                confirmText = 'Confirmar',
                cancelText = 'Cancelar',
                confirmClass = 'btn-primary',
                dangerous = false
            } = options;

            const modal = this.create({
                title,
                content: `<p>${message}</p>`,
                footer: `
                    <button class="btn btn-secondary" data-action="cancel">${cancelText}</button>
                    <button class="btn ${dangerous ? 'btn-danger' : confirmClass}" data-action="confirm">${confirmText}</button>
                `,
                closable: true,
                onClose: () => resolve(false)
            });

            modal.element.querySelector('[data-action="cancel"]').addEventListener('click', () => {
                modal.destroy();
                resolve(false);
            });

            modal.element.querySelector('[data-action="confirm"]').addEventListener('click', () => {
                modal.destroy();
                resolve(true);
            });

            modal.open();
        });
    },

    /**
     * Modal de alerta
     */
    alert(options = {}) {
        return new Promise((resolve) => {
            const {
                title = 'Aviso',
                message = '',
                buttonText = 'OK',
                type = 'info'
            } = options;

            const icons = {
                success: '<i class="fas fa-check-circle" style="color: var(--success-500); font-size: 3rem; margin-bottom: 1rem;"></i>',
                error: '<i class="fas fa-times-circle" style="color: var(--error-500); font-size: 3rem; margin-bottom: 1rem;"></i>',
                warning: '<i class="fas fa-exclamation-circle" style="color: var(--warning-500); font-size: 3rem; margin-bottom: 1rem;"></i>',
                info: '<i class="fas fa-info-circle" style="color: var(--primary-500); font-size: 3rem; margin-bottom: 1rem;"></i>'
            };

            const modal = this.create({
                title,
                content: `
                    <div style="text-align: center;">
                        ${icons[type] || icons.info}
                        <p>${message}</p>
                    </div>
                `,
                footer: `
                    <button class="btn btn-primary btn-block" data-action="ok">${buttonText}</button>
                `,
                closable: true,
                onClose: () => resolve()
            });

            modal.element.querySelector('[data-action="ok"]').addEventListener('click', () => {
                modal.destroy();
                resolve();
            });

            modal.open();
        });
    },

    /**
     * Modal de input
     */
    prompt(options = {}) {
        return new Promise((resolve) => {
            const {
                title = 'Entrada',
                message = '',
                placeholder = '',
                defaultValue = '',
                confirmText = 'OK',
                cancelText = 'Cancelar',
                inputType = 'text'
            } = options;

            const modal = this.create({
                title,
                content: `
                    ${message ? `<p style="margin-bottom: 1rem;">${message}</p>` : ''}
                    <input type="${inputType}" class="form-input" placeholder="${placeholder}" value="${defaultValue}" id="prompt-input">
                `,
                footer: `
                    <button class="btn btn-secondary" data-action="cancel">${cancelText}</button>
                    <button class="btn btn-primary" data-action="confirm">${confirmText}</button>
                `,
                closable: true,
                onClose: () => resolve(null)
            });

            const input = modal.element.querySelector('#prompt-input');
            input.focus();

            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    modal.destroy();
                    resolve(input.value);
                }
            });

            modal.element.querySelector('[data-action="cancel"]').addEventListener('click', () => {
                modal.destroy();
                resolve(null);
            });

            modal.element.querySelector('[data-action="confirm"]').addEventListener('click', () => {
                modal.destroy();
                resolve(input.value);
            });

            modal.open();
        });
    }
};

// Exporta para uso global
window.Modal = Modal;
