/* =====================================================
   API - TripPlan
   Simulação de chamadas de API (mock)
   ===================================================== */

const API = {
    // Simula delay de rede
    delay(ms = 500) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    /**
     * Simula resposta de sucesso
     */
    success(data) {
        return { success: true, data };
    },

    /**
     * Simula resposta de erro
     */
    error(message) {
        return { success: false, error: message };
    },

    // ==================== TRIPS ====================

    /**
     * Obtém viagens do usuário
     */
    async getTrips() {
        await this.delay(300);
        const trips = Storage.getTrips();
        return this.success(trips);
    },

    /**
     * Cria uma nova viagem
     */
    async createTrip(tripData) {
        await this.delay(500);
        const trip = {
            ...tripData,
            id: Helpers.generateId(),
            status: TRIP_STATUS.PLANNING,
            createdAt: new Date().toISOString()
        };
        Storage.addTrip(trip);
        return this.success(trip);
    },

    /**
     * Atualiza uma viagem
     */
    async updateTrip(tripId, updates) {
        await this.delay(400);
        Storage.updateTrip(tripId, updates);
        const trip = Storage.getTripById(tripId);
        return this.success(trip);
    },

    /**
     * Remove uma viagem
     */
    async deleteTrip(tripId) {
        await this.delay(400);
        Storage.removeTrip(tripId);
        return this.success({ deleted: true });
    },

    // ==================== RESERVATIONS ====================

    /**
     * Obtém reservas de uma viagem
     */
    async getReservations(tripId) {
        await this.delay(300);
        const reservations = Storage.getReservations(tripId);
        return this.success(reservations);
    },

    /**
     * Adiciona uma reserva
     */
    async addReservation(tripId, reservation) {
        await this.delay(500);
        Storage.addReservation(tripId, reservation);
        const reservations = Storage.getReservations(tripId);
        return this.success(reservations);
    },

    /**
     * Detecta conflitos de horários
     */
    async checkConflicts(tripId) {
        await this.delay(300);
        const reservations = Storage.getReservations(tripId);
        const conflicts = [];

        for (let i = 0; i < reservations.length; i++) {
            for (let j = i + 1; j < reservations.length; j++) {
                if (Helpers.hasTimeConflict(reservations[i], reservations[j])) {
                    conflicts.push({
                        event1: reservations[i],
                        event2: reservations[j]
                    });
                }
            }
        }

        return this.success(conflicts);
    },

    // ==================== GROUPS ====================

    /**
     * Obtém grupos do usuário
     */
    async getGroups() {
        await this.delay(300);
        const groups = Storage.getGroups();
        return this.success(groups);
    },

    /**
     * Cria um novo grupo
     */
    async createGroup(groupData) {
        await this.delay(500);
        const group = {
            ...groupData,
            id: Helpers.generateId(),
            status: GROUP_STATUS.PLANNING,
            members: [
                {
                    id: 'current_user',
                    name: 'Você',
                    role: 'admin',
                    joinedAt: new Date().toISOString()
                }
            ],
            createdAt: new Date().toISOString()
        };
        Storage.addGroup(group);
        return this.success(group);
    },

    /**
     * Adiciona membro ao grupo
     */
    async addGroupMember(groupId, memberData) {
        await this.delay(400);
        const groups = Storage.getGroups();
        const group = groups.find(g => g.id === groupId);
        if (group) {
            group.members.push({
                ...memberData,
                id: Helpers.generateId(),
                joinedAt: new Date().toISOString()
            });
            Storage.saveGroups(groups);
            return this.success(group);
        }
        return this.error('Grupo não encontrado');
    },

    /**
     * Registra voto
     */
    async submitVote(groupId, optionId, userId = 'current_user') {
        await this.delay(300);
        // Simula registro de voto
        return this.success({ voted: true, optionId });
    },

    // ==================== DESTINATIONS ====================

    /**
     * Busca destinos
     */
    async searchDestinations(query) {
        await this.delay(300);
        const filtered = POPULAR_DESTINATIONS.filter(d => 
            d.name.toLowerCase().includes(query.toLowerCase()) ||
            d.country.toLowerCase().includes(query.toLowerCase())
        );
        return this.success(filtered);
    },

    /**
     * Obtém sugestões de destinos
     */
    async getSuggestedDestinations() {
        await this.delay(200);
        const shuffled = [...POPULAR_DESTINATIONS].sort(() => 0.5 - Math.random());
        return this.success(shuffled.slice(0, 5));
    },

    // ==================== WEATHER ====================

    /**
     * Obtém previsão do tempo (mock)
     */
    async getWeather(destination) {
        await this.delay(400);
        const weather = {
            temperature: Math.floor(Math.random() * 20) + 15,
            condition: ['Ensolarado', 'Parcialmente Nublado', 'Nublado', 'Chuvoso'][Math.floor(Math.random() * 4)],
            humidity: Math.floor(Math.random() * 40) + 40,
            wind: Math.floor(Math.random() * 20) + 5,
            icon: ['fa-sun', 'fa-cloud-sun', 'fa-cloud', 'fa-cloud-rain'][Math.floor(Math.random() * 4)]
        };
        return this.success(weather);
    },

    // ==================== FEEDBACK ====================

    /**
     * Envia feedback
     */
    async submitFeedback(feedbackData) {
        await this.delay(500);
        Storage.saveFeedback(feedbackData);
        return this.success({ submitted: true });
    },

    /**
     * Envia NPS
     */
    async submitNPS(npsData) {
        await this.delay(400);
        Storage.saveFeedback({
            type: 'nps',
            ...npsData
        });
        return this.success({ submitted: true });
    },

    /**
     * Envia pesquisa de satisfação
     */
    async submitSurvey(surveyData) {
        await this.delay(500);
        Storage.saveFeedback({
            type: 'survey',
            ...surveyData
        });
        return this.success({ submitted: true });
    },

    // ==================== SYNC ====================

    /**
     * Sincroniza dados
     */
    async syncData() {
        await this.delay(800);
        // Simula sincronização
        return this.success({ synced: true, timestamp: new Date().toISOString() });
    },

    /**
     * Obtém última sincronização
     */
    async getLastSync() {
        await this.delay(100);
        const session = Storage.getSession();
        return this.success(session?.lastSync || null);
    },

    // ==================== OFFLINE ====================

    /**
     * Prepara dados para offline
     */
    async prepareOfflineData(tripId) {
        await this.delay(1000);
        const trip = Storage.getTripById(tripId);
        const reservations = Storage.getReservations(tripId);
        
        const offlineData = {
            trip,
            reservations,
            weather: await this.getWeather(trip?.destination),
            downloadedAt: new Date().toISOString()
        };

        Storage.saveOfflineData(tripId, offlineData);
        return this.success(offlineData);
    },

    // ==================== PLANNING TIME ====================

    /**
     * Registra tempo de planejamento
     */
    async savePlanningTime(tripId, timeInSeconds) {
        await this.delay(200);
        Storage.savePlanningTime(tripId, timeInSeconds);
        return this.success({ saved: true });
    },

    /**
     * Obtém estatísticas de tempo de planejamento
     */
    async getPlanningStats() {
        await this.delay(300);
        const times = Storage.getPlanningTimes();
        const values = Object.values(times).map(t => t.time);
        
        if (values.length === 0) {
            return this.success({
                average: 0,
                total: 0,
                count: 0
            });
        }

        return this.success({
            average: values.reduce((a, b) => a + b, 0) / values.length,
            total: values.reduce((a, b) => a + b, 0),
            count: values.length
        });
    }
};

// Exporta para uso global
window.API = API;
