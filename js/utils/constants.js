/* =====================================================
   CONSTANTES - TripPlan
   Valores constantes usados em toda a aplicação
   ===================================================== */

const APP_CONFIG = {
    name: 'TripPlan',
    version: '1.0.0',
    apiUrl: '/api',
    storagePrefix: 'tripplan_'
};

// Chaves de armazenamento
const STORAGE_KEYS = {
    TRIPS: 'trips',
    GROUPS: 'groups',
    RESERVATIONS: 'reservations',
    FEEDBACKS: 'feedbacks',
    PLANNING_TIMES: 'planningTimes',
    USER_PREFERENCES: 'userPreferences',
    SESSION: 'session',
    SESSION_ID: 'sessionId',
    USER: 'user',
    LAST_NPS: 'lastNPS',
    OFFLINE_DATA: 'offlineData'
};

// Categorias de reservas
const RESERVATION_TYPES = {
    FLIGHT: 'flight',
    HOTEL: 'hotel',
    ACTIVITY: 'activity',
    RESTAURANT: 'restaurant',
    TRANSPORT: 'transport',
    OTHER: 'other'
};

// Ícones por tipo de reserva
const RESERVATION_ICONS = {
    flight: 'fa-plane',
    hotel: 'fa-hotel',
    activity: 'fa-hiking',
    restaurant: 'fa-utensils',
    transport: 'fa-car',
    other: 'fa-calendar'
};

// Status de viagem
const TRIP_STATUS = {
    PLANNING: 'planning',
    CONFIRMED: 'confirmed',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
};

// Status de grupo
const GROUP_STATUS = {
    PLANNING: 'planning',
    CONFIRMED: 'confirmed',
    COMPLETED: 'completed'
};

// Tipos de preferências
const TRAVEL_PREFERENCES = {
    ADVENTURE: { id: 'adventure', label: 'Aventura', icon: 'fa-mountain' },
    BEACH: { id: 'beach', label: 'Praia', icon: 'fa-umbrella-beach' },
    CULTURE: { id: 'culture', label: 'Cultura', icon: 'fa-landmark' },
    GASTRONOMY: { id: 'gastronomy', label: 'Gastronomia', icon: 'fa-utensils' },
    NATURE: { id: 'nature', label: 'Natureza', icon: 'fa-tree' },
    NIGHTLIFE: { id: 'nightlife', label: 'Vida Noturna', icon: 'fa-moon' },
    RELAXATION: { id: 'relaxation', label: 'Relaxamento', icon: 'fa-spa' },
    SHOPPING: { id: 'shopping', label: 'Compras', icon: 'fa-shopping-bag' },
    SPORTS: { id: 'sports', label: 'Esportes', icon: 'fa-futbol' }
};

// Questões de feedback (NPS)
const NPS_QUESTIONS = {
    GENERAL: {
        id: 'general',
        question: 'Em uma escala de 0 a 10, o quanto você recomendaria o TripPlan para um amigo ou colega?',
        context: 'Sua opinião é muito importante para melhorarmos nosso serviço'
    },
    PLANNING: {
        id: 'planning',
        question: 'O quanto você está satisfeito com a facilidade de planejamento de viagem?',
        context: 'Avalie sua experiência ao planejar uma viagem'
    },
    GROUP: {
        id: 'group',
        question: 'O quanto você está satisfeito com a funcionalidade de planejamento em grupo?',
        context: 'Avalie a experiência de organizar viagens com outras pessoas'
    },
    OFFLINE: {
        id: 'offline',
        question: 'O quanto o acesso offline foi útil durante sua viagem?',
        context: 'Avalie a funcionalidade de acesso offline'
    },
    SYNC: {
        id: 'sync',
        question: 'O quanto você está satisfeito com a sincronização de horários e reservas?',
        context: 'Avalie a eficácia da sincronização automática'
    }
};

// Perguntas da pesquisa de satisfação
const SURVEY_QUESTIONS = [
    {
        id: 1,
        type: 'rating',
        question: 'Como você avalia a facilidade de uso do TripPlan?',
        options: [
            { value: 1, label: 'Muito difícil', emoji: '😣' },
            { value: 2, label: 'Difícil', emoji: '😕' },
            { value: 3, label: 'Neutro', emoji: '😐' },
            { value: 4, label: 'Fácil', emoji: '🙂' },
            { value: 5, label: 'Muito fácil', emoji: '😊' }
        ]
    },
    {
        id: 2,
        type: 'choice',
        question: 'Qual funcionalidade você mais utilizou?',
        options: [
            { value: 'planning', label: 'Planejamento de viagem' },
            { value: 'group', label: 'Viagem em grupo' },
            { value: 'timeline', label: 'Sincronização de horários' },
            { value: 'offline', label: 'Acesso offline' },
            { value: 'itinerary', label: 'Personalização de roteiros' }
        ]
    },
    {
        id: 3,
        type: 'rating',
        question: 'Qual o seu nível de estresse ao planejar viagens ANTES de usar o TripPlan?',
        options: [
            { value: 1, label: 'Nenhum', emoji: '😌' },
            { value: 2, label: 'Baixo', emoji: '🙂' },
            { value: 3, label: 'Moderado', emoji: '😐' },
            { value: 4, label: 'Alto', emoji: '😟' },
            { value: 5, label: 'Muito alto', emoji: '😫' }
        ]
    },
    {
        id: 4,
        type: 'rating',
        question: 'Qual o seu nível de estresse ao planejar viagens DEPOIS de usar o TripPlan?',
        options: [
            { value: 1, label: 'Nenhum', emoji: '😌' },
            { value: 2, label: 'Baixo', emoji: '🙂' },
            { value: 3, label: 'Moderado', emoji: '😐' },
            { value: 4, label: 'Alto', emoji: '😟' },
            { value: 5, label: 'Muito alto', emoji: '😫' }
        ]
    },
    {
        id: 5,
        type: 'choice',
        question: 'O recurso offline foi essencial durante sua viagem?',
        options: [
            { value: 'essential', label: 'Sim, foi essencial' },
            { value: 'useful', label: 'Foi útil, mas não essencial' },
            { value: 'not_used', label: 'Não utilizei' },
            { value: 'not_needed', label: 'Não precisei' }
        ]
    },
    {
        id: 6,
        type: 'text',
        question: 'O que podemos fazer para melhorar sua experiência?',
        placeholder: 'Compartilhe suas sugestões e ideias...'
    }
];

// Tags de feedback
const FEEDBACK_TAGS = [
    'Interface intuitiva',
    'Processo rápido',
    'Bom suporte',
    'Funcionalidades úteis',
    'Precisa melhorar',
    'Difícil de usar',
    'Muitos bugs',
    'Falta funcionalidade'
];

// Destinos populares (mock)
const POPULAR_DESTINATIONS = [
    { id: 1, name: 'Paris', country: 'França', image: '🇫🇷' },
    { id: 2, name: 'Tóquio', country: 'Japão', image: '🇯🇵' },
    { id: 3, name: 'Nova York', country: 'EUA', image: '🇺🇸' },
    { id: 4, name: 'Rio de Janeiro', country: 'Brasil', image: '🇧🇷' },
    { id: 5, name: 'Roma', country: 'Itália', image: '🇮🇹' },
    { id: 6, name: 'Barcelona', country: 'Espanha', image: '🇪🇸' },
    { id: 7, name: 'Londres', country: 'Reino Unido', image: '🇬🇧' },
    { id: 8, name: 'Sydney', country: 'Austrália', image: '🇦🇺' },
    { id: 9, name: 'Dubai', country: 'Emirados Árabes', image: '🇦🇪' },
    { id: 10, name: 'Lisboa', country: 'Portugal', image: '🇵🇹' }
];

// Mensagens do sistema
const MESSAGES = {
    SUCCESS: {
        TRIP_CREATED: 'Viagem criada com sucesso!',
        TRIP_UPDATED: 'Viagem atualizada com sucesso!',
        RESERVATION_ADDED: 'Reserva adicionada com sucesso!',
        GROUP_CREATED: 'Grupo criado com sucesso!',
        MEMBER_INVITED: 'Convite enviado com sucesso!',
        OFFLINE_SAVED: 'Dados salvos para acesso offline!',
        FEEDBACK_SENT: 'Obrigado pelo seu feedback!'
    },
    ERROR: {
        GENERIC: 'Ocorreu um erro. Por favor, tente novamente.',
        NETWORK: 'Erro de conexão. Verifique sua internet.',
        INVALID_DATA: 'Dados inválidos. Verifique as informações.',
        NOT_FOUND: 'Recurso não encontrado.'
    },
    WARNING: {
        CONFLICT: 'Conflito de horário detectado!',
        OFFLINE: 'Você está offline. Algumas funcionalidades podem estar limitadas.',
        UNSAVED: 'Você tem alterações não salvas.'
    },
    INFO: {
        SYNCING: 'Sincronizando dados...',
        LOADING: 'Carregando...',
        SAVING: 'Salvando...'
    }
};
