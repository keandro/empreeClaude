/* =====================================================
   STORAGE - TripPlan
   Gerenciamento de armazenamento local
   ===================================================== */

const Storage = {
    prefix: 'tripplan_',

    /**
     * Salva dados no localStorage
     */
    set(key, value) {
        try {
            const data = JSON.stringify(value);
            localStorage.setItem(this.prefix + key, data);
            return true;
        } catch (error) {
            console.error('Erro ao salvar no storage:', error);
            return false;
        }
    },

    /**
     * Obtém dados do localStorage
     */
    get(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(this.prefix + key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (error) {
            console.error('Erro ao ler do storage:', error);
            return defaultValue;
        }
    },

    /**
     * Remove item do localStorage
     */
    remove(key) {
        try {
            localStorage.removeItem(this.prefix + key);
            return true;
        } catch (error) {
            console.error('Erro ao remover do storage:', error);
            return false;
        }
    },

    /**
     * Limpa todos os dados do app
     */
    clear() {
        try {
            Object.keys(localStorage)
                .filter(key => key.startsWith(this.prefix))
                .forEach(key => localStorage.removeItem(key));
            return true;
        } catch (error) {
            console.error('Erro ao limpar storage:', error);
            return false;
        }
    },

    /**
     * Verifica se existe uma chave
     */
    has(key) {
        return localStorage.getItem(this.prefix + key) !== null;
    },

    /**
     * Obtém uso de espaço
     */
    getUsage() {
        let total = 0;
        Object.keys(localStorage)
            .filter(key => key.startsWith(this.prefix))
            .forEach(key => {
                total += localStorage.getItem(key).length * 2; // UTF-16
            });
        return total;
    },

    /**
     * Formata uso de espaço
     */
    getFormattedUsage() {
        return Helpers.formatFileSize(this.getUsage());
    },

    // ==================== TRIPS ====================

    /**
     * Salva lista de viagens
     */
    saveTrips(trips) {
        return this.set('trips', trips);
    },

    /**
     * Obtém lista de viagens
     */
    getTrips() {
        return this.get('trips', []);
    },

    /**
     * Adiciona uma viagem
     */
    addTrip(trip) {
        const trips = this.getTrips();
        trip.id = trip.id || Helpers.generateId();
        trip.createdAt = trip.createdAt || new Date().toISOString();
        trips.push(trip);
        return this.saveTrips(trips);
    },

    /**
     * Atualiza uma viagem
     */
    updateTrip(tripId, updates) {
        const trips = this.getTrips();
        const index = trips.findIndex(t => t.id === tripId);
        if (index !== -1) {
            trips[index] = { ...trips[index], ...updates, updatedAt: new Date().toISOString() };
            return this.saveTrips(trips);
        }
        return false;
    },

    /**
     * Remove uma viagem
     */
    removeTrip(tripId) {
        const trips = this.getTrips().filter(t => t.id !== tripId);
        return this.saveTrips(trips);
    },

    /**
     * Obtém viagem por ID
     */
    getTripById(tripId) {
        return this.getTrips().find(t => t.id === tripId);
    },

    // ==================== RESERVATIONS ====================

    /**
     * Salva reservas de uma viagem
     */
    saveReservations(tripId, reservations) {
        return this.set(`reservations_${tripId}`, reservations);
    },

    /**
     * Obtém reservas de uma viagem
     */
    getReservations(tripId) {
        return this.get(`reservations_${tripId}`, []);
    },

    /**
     * Adiciona uma reserva
     */
    addReservation(tripId, reservation) {
        const reservations = this.getReservations(tripId);
        reservation.id = reservation.id || Helpers.generateId();
        reservation.createdAt = new Date().toISOString();
        reservations.push(reservation);
        return this.saveReservations(tripId, reservations);
    },

    // ==================== GROUPS ====================

    /**
     * Salva grupos
     */
    saveGroups(groups) {
        return this.set('groups', groups);
    },

    /**
     * Obtém grupos
     */
    getGroups() {
        return this.get('groups', []);
    },

    /**
     * Adiciona um grupo
     */
    addGroup(group) {
        const groups = this.getGroups();
        group.id = group.id || Helpers.generateId();
        group.createdAt = new Date().toISOString();
        groups.push(group);
        return this.saveGroups(groups);
    },

    // ==================== FEEDBACK ====================

    /**
     * Salva feedback
     */
    saveFeedback(feedback) {
        const feedbacks = this.get('feedbacks', []);
        feedback.id = Helpers.generateId();
        feedback.timestamp = new Date().toISOString();
        feedbacks.push(feedback);
        return this.set('feedbacks', feedbacks);
    },

    /**
     * Obtém todos os feedbacks
     */
    getFeedbacks() {
        return this.get('feedbacks', []);
    },

    // ==================== PLANNING TIME ====================

    /**
     * Salva tempo de planejamento
     */
    savePlanningTime(tripId, timeInSeconds) {
        const times = this.get('planningTimes', {});
        times[tripId] = {
            time: timeInSeconds,
            timestamp: new Date().toISOString()
        };
        return this.set('planningTimes', times);
    },

    /**
     * Obtém tempos de planejamento
     */
    getPlanningTimes() {
        return this.get('planningTimes', {});
    },

    // ==================== OFFLINE DATA ====================

    /**
     * Salva dados para offline
     */
    saveOfflineData(tripId, data) {
        return this.set(`offline_${tripId}`, {
            data,
            savedAt: new Date().toISOString()
        });
    },

    /**
     * Obtém dados offline
     */
    getOfflineData(tripId) {
        return this.get(`offline_${tripId}`, null);
    },

    /**
     * Lista todos os dados offline
     */
    listOfflineData() {
        const offlineItems = [];
        Object.keys(localStorage)
            .filter(key => key.startsWith(this.prefix + 'offline_'))
            .forEach(key => {
                const tripId = key.replace(this.prefix + 'offline_', '');
                const data = this.get(`offline_${tripId}`);
                if (data) {
                    offlineItems.push({
                        tripId,
                        savedAt: data.savedAt,
                        size: JSON.stringify(data).length * 2
                    });
                }
            });
        return offlineItems;
    },

    // ==================== USER PREFERENCES ====================

    /**
     * Salva preferências do usuário
     */
    savePreferences(preferences) {
        return this.set('userPreferences', preferences);
    },

    /**
     * Obtém preferências do usuário
     */
    getPreferences() {
        return this.get('userPreferences', {
            theme: 'light',
            notifications: true,
            autoSync: true,
            language: 'pt-BR'
        });
    },

    // ==================== SESSION ====================

    /**
     * Salva dados de sessão
     */
    saveSession(data) {
        return this.set('session', data);
    },

    /**
     * Obtém dados de sessão
     */
    getSession() {
        return this.get('session', null);
    },

    /**
     * Limpa sessão
     */
    clearSession() {
        return this.remove('session');
    },

    /**
     * Obtém ID da sessão (cria se não existir)
     */
    getSessionId() {
        let sessionId = this.get('sessionId');
        if (!sessionId) {
            sessionId = Helpers.generateId();
            this.set('sessionId', sessionId);
        }
        return sessionId;
    },

    /**
     * Obtém dados do usuário
     */
    getUser() {
        return this.get('user', {
            name: 'Usuário Teste',
            email: 'usuario@teste.com'
        });
    },

    /**
     * Salva dados do usuário
     */
    saveUser(user) {
        return this.set('user', user);
    }
};

// Exporta para uso global
window.Storage = Storage;
