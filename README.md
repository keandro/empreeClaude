# TripPlan - Aplicativo de Planejamento de Viagens

<div align="center">

![TripPlan Logo](https://via.placeholder.com/150x150/6366f1/ffffff?text=TripPlan)

**Uma aplicação frontend moderna para planejamento de viagens**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=flat&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)

</div>

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Hipóteses Testadas](#-hipóteses-testadas)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Como Executar](#-como-executar)
- [Desenvolvimento](#-desenvolvimento)
- [Métricas e Feedback](#-métricas-e-feedback)

---

## 🎯 Sobre o Projeto

O **TripPlan** é uma aplicação frontend desenvolvida para testar hipóteses relacionadas ao planejamento de viagens. O objetivo é validar se uma solução digital integrada pode reduzir a complexidade, tempo e estresse associados ao planejamento de viagens.

### Contexto

O planejamento de viagens envolve múltiplas etapas: pesquisa de destinos, reservas de voos e hospedagem, criação de roteiros e coordenação com outros viajantes. Este processo fragmentado frequentemente resulta em:

- ⏰ Alto tempo investido
- 😫 Estresse e frustração
- 🔀 Desorganização de informações
- 👥 Dificuldade de coordenação em grupo

---

## 🔬 Hipóteses Testadas

### Hipótese 1: Complexidade e Tempo de Planejamento
> **"Usuários gastam mais de 5 horas para planejar uma viagem completa usando múltiplas ferramentas"**

**Métricas:**
- Tempo total de planejamento (antes vs depois)
- Número de etapas/cliques para completar uma viagem
- Taxa de conclusão do planejamento

### Hipótese 2: Planejamento em Grupo
> **"A coordenação de viagens em grupo é significativamente mais complexa e gera conflitos"**

**Métricas:**
- Tempo para consenso em grupo
- Número de revisões necessárias
- Satisfação dos participantes

### Hipótese 3: Acesso Offline
> **"Viajantes frequentemente precisam de acesso a informações sem conexão à internet"**

**Métricas:**
- Uso do modo offline
- Dados acessados offline
- Taxa de sincronização bem-sucedida

### Hipótese 4: Visualização Consolidada
> **"A falta de uma visão consolidada de todas as informações da viagem causa problemas"**

**Métricas:**
- Frequência de consulta ao dashboard
- Tempo de busca por informações
- Redução de itens esquecidos

### Hipótese 5: Sincronização de Horários
> **"Conflitos de horários entre reservas e atividades são comuns e problemáticos"**

**Métricas:**
- Conflitos detectados
- Tempo de resolução
- Satisfação com a organização temporal

---

## ✨ Funcionalidades

### 🏠 Dashboard (Hipótese 4)
- Visão consolidada de todas as viagens
- Cards informativos com status
- Próximos eventos e lembretes
- Estatísticas de viagem

### 📝 Planejamento (Hipótese 1)
- Wizard passo-a-passo
- Timer de planejamento integrado
- Templates de viagem
- Sugestões inteligentes

### 👥 Grupos (Hipótese 2)
- Criação e gestão de grupos
- Sistema de votação
- Chat integrado
- Divisão de despesas

### 📅 Timeline (Hipótese 5)
- Visualização cronológica
- Detecção de conflitos
- Sincronização de calendários
- Alertas de sobreposição

### 📴 Modo Offline (Hipótese 3)
- Acesso sem conexão
- Cache de dados essenciais
- Sincronização automática
- Indicador de status

### 📊 Feedback
- NPS (Net Promoter Score)
- Pesquisas contextuais
- Métricas de estresse
- Feedback inline

---

## 🛠 Tecnologias

Este projeto foi desenvolvido utilizando apenas tecnologias nativas, sem frameworks externos:

| Tecnologia | Uso |
|------------|-----|
| **HTML5** | Estrutura semântica |
| **CSS3** | Estilização com Custom Properties |
| **JavaScript ES6+** | Lógica e interatividade |
| **Service Worker** | PWA e suporte offline |
| **LocalStorage** | Persistência de dados |
| **IndexedDB** | Armazenamento offline robusto |

### Características Técnicas

- 🎨 **Design System** com CSS Custom Properties
- 📱 **Responsivo** para desktop e mobile
- 🔌 **PWA** com instalação nativa
- 💾 **Offline-first** com cache inteligente
- 🚀 **SPA** com roteamento hash-based
- 📦 **Modular** com arquivos separados

---

## 📁 Estrutura do Projeto

```
tripplan/
├── index.html              # Página principal (SPA)
├── manifest.json           # Configuração PWA
├── sw.js                   # Service Worker
├── package.json            # Configuração npm
├── README.md               # Este arquivo
│
├── styles/                 # Estilos CSS
│   ├── variables.css       # Design tokens
│   ├── main.css            # Estilos globais
│   ├── components.css      # Componentes reutilizáveis
│   ├── dashboard.css       # Estilos do dashboard
│   ├── planning.css        # Estilos do planejamento
│   ├── group.css           # Estilos de grupos
│   ├── timeline.css        # Estilos da timeline
│   ├── offline.css         # Estilos do modo offline
│   └── feedback.css        # Estilos de feedback
│
└── js/                     # JavaScript
    ├── app.js              # Aplicação principal
    │
    ├── utils/              # Utilitários
    │   ├── constants.js    # Constantes globais
    │   ├── helpers.js      # Funções auxiliares
    │   ├── storage.js      # Gerenciamento de storage
    │   └── api.js          # Simulação de API
    │
    ├── components/         # Componentes UI
    │   ├── toast.js        # Sistema de notificações
    │   ├── modal.js        # Sistema de modais
    │   └── timer.js        # Timer de planejamento
    │
    └── pages/              # Páginas da aplicação
        ├── dashboard.js    # Página Dashboard
        ├── planning.js     # Página Planejamento
        ├── group.js        # Página Grupos
        ├── timeline.js     # Página Timeline
        ├── offline.js      # Página Offline
        └── feedback.js     # Página Feedback
```

---

## 🚀 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v14 ou superior)
- NPM (incluído com Node.js)
- Navegador moderno (Chrome, Firefox, Edge, Safari)

### Instalação

1. **Clone o repositório** (ou extraia os arquivos):

```bash
git clone <url-do-repositorio>
cd tripplan
```

2. **Instale as dependências**:

```bash
npm install
```

3. **Inicie o servidor de desenvolvimento**:

```bash
npm start
```

4. **Acesse a aplicação**:

Abra seu navegador e acesse:
```
http://127.0.0.1:8080
```

### Comandos Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia servidor de desenvolvimento com live-reload |
| `npm run dev` | Alias para `npm start` |

---

## 💻 Desenvolvimento

### Servidor de Desenvolvimento

O projeto utiliza o `live-server` para desenvolvimento, que oferece:

- ✅ Hot reload automático
- ✅ Suporte a SPA (fallback para index.html)
- ✅ Servidor HTTPS opcional
- ✅ Suporte a PWA

### Adicionando Novas Páginas

1. Crie o arquivo CSS em `styles/`:
```css
/* styles/nova-pagina.css */
#page-nova { /* estilos */ }
```

2. Crie o arquivo JS em `js/pages/`:
```javascript
// js/pages/nova-pagina.js
const NovaPagina = {
    init() { /* ... */ },
    render() { /* ... */ },
    bindEvents() { /* ... */ }
};
window.NovaPagina = NovaPagina;
```

3. Adicione a página no `index.html`:
```html
<div id="page-nova" class="page">
    <!-- Conteúdo -->
</div>
```

4. Registre a rota em `js/app.js`

### Padrões de Código

- **JavaScript**: ES6+ com modules pattern
- **CSS**: BEM methodology + CSS Custom Properties
- **HTML**: Semântico e acessível

---

## 📊 Métricas e Feedback

### Sistema de NPS

O aplicativo inclui um sistema de Net Promoter Score que:

- Solicita avaliação após ações importantes
- Permite comentários opcionais
- Armazena feedbacks localmente
- Sincroniza quando online

### Métricas Coletadas

| Métrica | Hipótese | Descrição |
|---------|----------|-----------|
| Tempo de planejamento | H1 | Cronometra cada sessão |
| Cliques até conclusão | H1 | Conta interações |
| Votações em grupo | H2 | Registra participação |
| Acessos offline | H3 | Monitora uso sem conexão |
| Consultas ao dashboard | H4 | Frequência de acesso |
| Conflitos detectados | H5 | Sobreposições identificadas |

### Feedback Inline

Cada funcionalidade possui feedback contextual:
- 👍 / 👎 para avaliação rápida
- Escala de estresse
- Tags de categorização

---

## 📄 Licença

Este projeto foi desenvolvido para fins de validação de hipóteses e pode ser utilizado livremente para fins educacionais e de pesquisa.

---

## 🤝 Contribuindo

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📧 Contato

Para dúvidas ou sugestões, abra uma issue neste repositório.

---

<div align="center">

**Desenvolvido com ❤️ para validação de hipóteses**

</div>
