/* =====================================================
   GROUP PAGE - TripPlan
   Planejamento em grupo (Hipótese 2)
   ===================================================== */

const GroupPage = {
    groups: [],
    currentGroup: null,
    currentTab: 'voting',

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
        // Dados mockados para demonstração
        this.groups = [
            {
                id: '1',
                name: 'Viagem de Formatura',
                destination: 'Cancún, México',
                startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                endDate: new Date(Date.now() + 37 * 24 * 60 * 60 * 1000).toISOString(),
                status: GROUP_STATUS.PLANNING,
                members: [
                    { id: '1', name: 'Você', role: 'admin', online: true },
                    { id: '2', name: 'Ana Paula', role: 'member', online: true },
                    { id: '3', name: 'Carlos Silva', role: 'member', online: false },
                    { id: '4', name: 'Maria Santos', role: 'member', online: true }
                ]
            },
            {
                id: '2',
                name: 'Férias em Família',
                destination: 'Gramado, Brasil',
                startDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
                endDate: new Date(Date.now() + 65 * 24 * 60 * 60 * 1000).toISOString(),
                status: GROUP_STATUS.CONFIRMED,
                members: [
                    { id: '1', name: 'Você', role: 'admin', online: true },
                    { id: '2', name: 'Papai', role: 'member', online: false },
                    { id: '3', name: 'Mamãe', role: 'member', online: false }
                ]
            }
        ];
    },

    /**
     * Renderiza a página
     */
    render() {
        const page = document.getElementById('page-group');
        
        page.innerHTML = `
            <div class="group-header">
                <div class="group-header-left">
                    <h1>Viagens em Grupo</h1>
                    <p>Organize viagens colaborativas com amigos e família</p>
                </div>
                <div class="group-header-actions">
                    <button class="btn btn-primary" id="btn-create-group">
                        <i class="fas fa-plus"></i>
                        Novo Grupo
                    </button>
                </div>
            </div>

            ${this.currentGroup ? this.renderGroupDetail() : this.renderGroupsList()}
        `;
    },

    /**
     * Renderiza lista de grupos
     */
    renderGroupsList() {
        return `
            <div class="groups-container">
                ${this.groups.map(group => this.renderGroupCard(group)).join('')}
                
                <div class="group-card create-group-card" id="create-group-card">
                    <div class="create-group-icon">
                        <i class="fas fa-plus"></i>
                    </div>
                    <div class="create-group-text">Criar Novo Grupo</div>
                    <div class="create-group-subtext">Organize uma viagem colaborativa</div>
                </div>
            </div>
        `;
    },

    /**
     * Renderiza card de grupo
     */
    renderGroupCard(group) {
        const memberColors = ['#4F46E5', '#0D9488', '#DC2626', '#D97706', '#059669'];
        
        return `
            <div class="group-card" data-group-id="${group.id}">
                <div class="group-card-banner"></div>
                <div class="group-card-body">
                    <div class="group-card-title">${group.name}</div>
                    <div class="group-card-destination">
                        <i class="fas fa-map-marker-alt"></i>
                        ${group.destination}
                    </div>
                    <div class="group-card-dates">
                        <i class="fas fa-calendar"></i>
                        ${Helpers.formatDate(group.startDate)} - ${Helpers.formatDate(group.endDate)}
                    </div>
                    <div class="group-card-members">
                        <div class="members-avatars">
                            ${group.members.slice(0, 4).map((member, i) => `
                                <div class="avatar avatar-sm" style="background-color: ${memberColors[i]}20; color: ${memberColors[i]}">
                                    ${Helpers.getInitials(member.name)}
                                </div>
                            `).join('')}
                            ${group.members.length > 4 ? `
                                <div class="avatar avatar-sm" style="background-color: var(--gray-100); color: var(--gray-600)">
                                    +${group.members.length - 4}
                                </div>
                            ` : ''}
                        </div>
                        <span class="members-count">${group.members.length} membros</span>
                    </div>
                </div>
                <div class="group-card-footer">
                    <span class="group-status ${group.status}">
                        <i class="fas ${group.status === 'planning' ? 'fa-edit' : 'fa-check'}"></i>
                        ${group.status === 'planning' ? 'Planejando' : 'Confirmado'}
                    </span>
                    <button class="btn btn-ghost btn-sm">
                        <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
    },

    /**
     * Renderiza detalhe do grupo
     */
    renderGroupDetail() {
        const group = this.currentGroup;
        const memberColors = ['#4F46E5', '#0D9488', '#DC2626', '#D97706', '#059669'];

        return `
            <button class="btn btn-ghost" id="btn-back-to-list" style="margin-bottom: var(--spacing-4);">
                <i class="fas fa-arrow-left"></i>
                Voltar para lista
            </button>

            <div class="group-detail">
                <div class="group-main-content">
                    <div class="group-info-header">
                        <div class="group-cover"></div>
                        <div class="group-info-body">
                            <div class="group-title-row">
                                <div>
                                    <h2 class="group-name">${group.name}</h2>
                                    <div class="group-meta">
                                        <div class="group-meta-item">
                                            <i class="fas fa-map-marker-alt"></i>
                                            ${group.destination}
                                        </div>
                                        <div class="group-meta-item">
                                            <i class="fas fa-calendar"></i>
                                            ${Helpers.formatDate(group.startDate)} - ${Helpers.formatDate(group.endDate)}
                                        </div>
                                        <div class="group-meta-item">
                                            <i class="fas fa-users"></i>
                                            ${group.members.length} membros
                                        </div>
                                    </div>
                                </div>
                                <button class="btn btn-secondary">
                                    <i class="fas fa-cog"></i>
                                    Configurações
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="group-tabs">
                        <div class="group-tabs-header">
                            <div class="group-tab ${this.currentTab === 'voting' ? 'active' : ''}" data-tab="voting">
                                <i class="fas fa-vote-yea"></i>
                                Votações
                            </div>
                            <div class="group-tab ${this.currentTab === 'discussion' ? 'active' : ''}" data-tab="discussion">
                                <i class="fas fa-comments"></i>
                                Discussão
                            </div>
                            <div class="group-tab ${this.currentTab === 'itinerary' ? 'active' : ''}" data-tab="itinerary">
                                <i class="fas fa-route"></i>
                                Roteiro
                            </div>
                            <div class="group-tab ${this.currentTab === 'expenses' ? 'active' : ''}" data-tab="expenses">
                                <i class="fas fa-wallet"></i>
                                Despesas
                            </div>
                        </div>
                        <div class="group-tab-content">
                            ${this.renderTabContent()}
                        </div>
                    </div>
                </div>

                <div class="group-sidebar">
                    ${this.renderGroupMembers(group, memberColors)}
                    ${this.renderActivityFeed()}
                </div>
            </div>
        `;
    },

    /**
     * Renderiza conteúdo da tab
     */
    renderTabContent() {
        switch (this.currentTab) {
            case 'voting':
                return this.renderVotingTab();
            case 'discussion':
                return this.renderDiscussionTab();
            case 'itinerary':
                return this.renderItineraryTab();
            case 'expenses':
                return this.renderExpensesTab();
            default:
                return '';
        }
    },

    /**
     * Tab de votações
     */
    renderVotingTab() {
        return `
            <div class="voting-section">
                <div class="voting-header">
                    <h4 class="voting-title">Escolha do Hotel</h4>
                    <span class="badge badge-warning">Votação aberta</span>
                </div>
                <div class="voting-cards">
                    ${this.renderVotingCard({
                        option: 'Hotel Fiesta Americana',
                        details: '5 estrelas • All-inclusive • Frente ao mar',
                        votes: 3,
                        totalVotes: 4,
                        voters: ['Ana', 'Carlos', 'Você'],
                        voted: true
                    })}
                    ${this.renderVotingCard({
                        option: 'The Westin Resort',
                        details: '5 estrelas • Meia pensão • Centro',
                        votes: 1,
                        totalVotes: 4,
                        voters: ['Maria'],
                        voted: false
                    })}
                </div>
            </div>

            <div class="voting-section">
                <div class="voting-header">
                    <h4 class="voting-title">Atividades do Dia 3</h4>
                    <span class="badge badge-gray">Encerrada</span>
                </div>
                <div class="voting-cards">
                    ${this.renderVotingCard({
                        option: 'Chichén Itzá Tour',
                        details: 'Tour guiado de dia inteiro',
                        votes: 4,
                        totalVotes: 4,
                        voters: ['Ana', 'Carlos', 'Maria', 'Você'],
                        voted: true,
                        winner: true
                    })}
                    ${this.renderVotingCard({
                        option: 'Dia de Praia',
                        details: 'Relaxar na praia do hotel',
                        votes: 0,
                        totalVotes: 4,
                        voters: [],
                        voted: false
                    })}
                </div>
            </div>

            <button class="btn btn-primary" style="margin-top: var(--spacing-4);">
                <i class="fas fa-plus"></i>
                Criar Nova Votação
            </button>
        `;
    },

    /**
     * Renderiza card de votação
     */
    renderVotingCard(data) {
        const percentage = data.totalVotes > 0 ? (data.votes / data.totalVotes) * 100 : 0;
        
        return `
            <div class="voting-card ${data.voted ? 'voted' : ''} ${data.winner ? 'winner' : ''}">
                <div class="voting-card-header">
                    <span class="voting-card-option">${data.option}</span>
                    ${data.winner ? '<span class="voting-card-badge"><i class="fas fa-trophy"></i> Vencedor</span>' : ''}
                </div>
                <div class="voting-card-details">${data.details}</div>
                <div class="voting-progress">
                    <div class="voting-progress-bar" style="width: ${percentage}%"></div>
                </div>
                <div class="voting-voters">
                    <div class="voters-avatars">
                        ${data.voters.slice(0, 3).map((voter, i) => `
                            <div class="avatar">${Helpers.getInitials(voter)}</div>
                        `).join('')}
                    </div>
                    <span class="votes-count">${data.votes} de ${data.totalVotes} votos</span>
                </div>
            </div>
        `;
    },

    /**
     * Tab de discussão
     */
    renderDiscussionTab() {
        return `
            <div class="discussion-section">
                <div class="discussion-messages">
                    ${this.renderMessage({
                        author: 'Ana Paula',
                        message: 'Pessoal, o que acham de incluir um dia em Tulum? Vi fotos incríveis!',
                        time: 'há 2 horas'
                    })}
                    ${this.renderMessage({
                        author: 'Carlos Silva',
                        message: 'Boa ideia! Tulum é lindo mesmo. Podemos ir no terceiro dia?',
                        time: 'há 1 hora'
                    })}
                    ${this.renderMessage({
                        author: 'Você',
                        message: 'Concordo! Vou pesquisar tours para lá e criar uma votação.',
                        time: 'há 30 minutos'
                    })}
                    ${this.renderMessage({
                        author: 'Maria Santos',
                        message: 'Perfeito! Lembrem de verificar o tempo de deslocamento. 🚗',
                        time: 'há 10 minutos'
                    })}
                </div>
                
                <div class="message-input-container">
                    <input type="text" class="message-input" placeholder="Digite sua mensagem..." id="message-input">
                    <button class="btn btn-primary btn-icon" id="btn-send-message">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        `;
    },

    /**
     * Renderiza mensagem
     */
    renderMessage(data) {
        const color = Helpers.stringToColor(data.author);
        return `
            <div class="message">
                <div class="message-avatar">
                    <div class="avatar" style="background-color: ${color}20; color: ${color}">
                        ${Helpers.getInitials(data.author)}
                    </div>
                </div>
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-author">${data.author}</span>
                        <span class="message-time">${data.time}</span>
                    </div>
                    <div class="message-text">${data.message}</div>
                </div>
            </div>
        `;
    },

    /**
     * Tab de roteiro
     */
    renderItineraryTab() {
        return `
            <div class="empty-state">
                <div class="empty-state-icon">
                    <i class="fas fa-route"></i>
                </div>
                <h4 class="empty-state-title">Roteiro em construção</h4>
                <p class="empty-state-description">
                    O roteiro será criado após as votações serem concluídas.
                </p>
                <button class="btn btn-primary">
                    <i class="fas fa-magic"></i>
                    Gerar Roteiro Automático
                </button>
            </div>
        `;
    },

    /**
     * Tab de despesas
     */
    renderExpensesTab() {
        return `
            <div class="empty-state">
                <div class="empty-state-icon">
                    <i class="fas fa-calculator"></i>
                </div>
                <h4 class="empty-state-title">Controle de despesas</h4>
                <p class="empty-state-description">
                    Adicione despesas compartilhadas e divida entre os membros.
                </p>
                <button class="btn btn-primary">
                    <i class="fas fa-plus"></i>
                    Adicionar Despesa
                </button>
            </div>
        `;
    },

    /**
     * Renderiza membros do grupo
     */
    renderGroupMembers(group, colors) {
        return `
            <div class="group-members-widget">
                <div class="widget-header">
                    <h4 class="widget-title">Membros</h4>
                    <button class="btn btn-ghost btn-sm" id="btn-invite-member">
                        <i class="fas fa-user-plus"></i>
                    </button>
                </div>
                
                ${group.members.map((member, i) => `
                    <div class="group-member-item">
                        <div class="avatar" style="background-color: ${colors[i % colors.length]}20; color: ${colors[i % colors.length]}">
                            ${Helpers.getInitials(member.name)}
                        </div>
                        <div class="member-info-wrapper">
                            <div class="member-name-wrapper">
                                <span class="member-name">${member.name}</span>
                                ${member.role === 'admin' ? '<span class="member-badge">Admin</span>' : ''}
                            </div>
                            <span class="member-status-text">${member.online ? 'Online' : 'Offline'}</span>
                        </div>
                        <div class="member-status ${member.online ? 'online' : 'offline'}"></div>
                    </div>
                `).join('')}

                <div class="invite-link-container">
                    <label class="invite-link-label">Link de convite</label>
                    <div class="invite-link-input">
                        <input type="text" value="tripplan.app/g/${group.id}" readonly id="invite-link">
                        <button class="btn btn-secondary btn-sm" id="btn-copy-link">
                            <i class="fas fa-copy"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Renderiza feed de atividades
     */
    renderActivityFeed() {
        const activities = [
            { type: 'vote', text: '<strong>Ana</strong> votou em Hotel Fiesta Americana', time: 'há 2h' },
            { type: 'message', text: '<strong>Carlos</strong> enviou uma mensagem', time: 'há 1h' },
            { type: 'join', text: '<strong>Maria</strong> entrou no grupo', time: 'há 3h' },
            { type: 'add', text: '<strong>Você</strong> criou uma votação', time: 'há 4h' }
        ];

        return `
            <div class="activity-feed-widget">
                <div class="widget-header">
                    <h4 class="widget-title">Atividades Recentes</h4>
                </div>
                
                ${activities.map(activity => `
                    <div class="activity-item">
                        <div class="activity-icon ${activity.type}">
                            <i class="fas ${this.getActivityIcon(activity.type)}"></i>
                        </div>
                        <div class="activity-content">
                            <div class="activity-text">${activity.text}</div>
                            <div class="activity-time">${activity.time}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    /**
     * Obtém ícone de atividade
     */
    getActivityIcon(type) {
        const icons = {
            vote: 'fa-vote-yea',
            message: 'fa-comment',
            join: 'fa-user-plus',
            add: 'fa-plus'
        };
        return icons[type] || 'fa-circle';
    },

    /**
     * Bindear eventos
     */
    bindEvents() {
        const page = document.getElementById('page-group');

        // Criar grupo
        page.querySelector('#btn-create-group')?.addEventListener('click', () => this.createGroup());
        page.querySelector('#create-group-card')?.addEventListener('click', () => this.createGroup());

        // Abrir grupo
        page.querySelectorAll('.group-card:not(.create-group-card)').forEach(card => {
            card.addEventListener('click', () => {
                const groupId = card.dataset.groupId;
                this.openGroup(groupId);
            });
        });

        // Voltar para lista
        page.querySelector('#btn-back-to-list')?.addEventListener('click', () => {
            this.currentGroup = null;
            this.render();
            this.bindEvents();
        });

        // Tabs
        page.querySelectorAll('.group-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                this.currentTab = tab.dataset.tab;
                this.render();
                this.bindEvents();
            });
        });

        // Copiar link
        page.querySelector('#btn-copy-link')?.addEventListener('click', () => {
            const link = page.querySelector('#invite-link');
            link.select();
            document.execCommand('copy');
            Toast.success('Copiado!', 'Link de convite copiado para a área de transferência');
        });

        // Enviar mensagem
        page.querySelector('#btn-send-message')?.addEventListener('click', () => {
            const input = page.querySelector('#message-input');
            if (input.value.trim()) {
                Toast.success('Mensagem enviada!');
                input.value = '';
            }
        });

        page.querySelector('#message-input')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                page.querySelector('#btn-send-message').click();
            }
        });
    },

    /**
     * Abre detalhes do grupo
     */
    openGroup(groupId) {
        this.currentGroup = this.groups.find(g => g.id === groupId);
        this.render();
        this.bindEvents();
    },

    /**
     * Cria novo grupo
     */
    async createGroup() {
        const name = await Modal.prompt({
            title: 'Criar Novo Grupo',
            message: 'Digite um nome para o grupo:',
            placeholder: 'Ex: Viagem de Formatura'
        });

        if (name) {
            const newGroup = {
                id: Helpers.generateId(),
                name,
                destination: 'A definir',
                startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                endDate: new Date(Date.now() + 37 * 24 * 60 * 60 * 1000).toISOString(),
                status: GROUP_STATUS.PLANNING,
                members: [
                    { id: '1', name: 'Você', role: 'admin', online: true }
                ]
            };

            this.groups.push(newGroup);
            Toast.success(MESSAGES.SUCCESS.GROUP_CREATED);
            this.currentGroup = newGroup;
            this.render();
            this.bindEvents();

            // Mostra NPS após criar grupo
            setTimeout(() => {
                NPSFeedback.show('group');
            }, 2000);
        }
    }
};

// Exporta para uso global
window.GroupPage = GroupPage;
