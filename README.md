# 🔗 Encurta.me - URL Shortener Backend

Uma API REST robusta para encurtamento de URLs com autenticação, analytics e notificações em tempo real.

## 📋 Índice

- [Características](#-características)
- [Tecnologias](#-tecnologias)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Configuração](#-configuração)
- [Uso](#-uso)
- [Documentação da API](#-documentação-da-api)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Middlewares](#-middlewares)
- [Modelos de Dados](#-modelos-de-dados)
- [Contribuição](#-contribuição)

## ✨ Características

- 🔐 **Autenticação**: Integração com Clerk para autenticação segura
- 🔗 **Encurtamento de URLs**: Geração de códigos únicos para URLs
- 📊 **Analytics**: Estatísticas detalhadas de cliques e performance
- 🔔 **Sistema de Notificações**: Notificações em tempo real para usuários
- 📱 **API RESTful**: Endpoints bem estruturados e documentados
- 🛡️ **Validação**: Validação robusta com Zod e TSOA
- 📚 **Documentação**: Swagger/OpenAPI integrado
- 🚀 **Performance**: MongoDB com agregações otimizadas
- 🔄 **Redirecionamento**: Sistema inteligente de redirecionamento

## 🛠 Tecnologias

### Backend

- **Node.js** - Runtime JavaScript
- **TypeScript** - Tipagem estática
- **Express.js** - Framework web
- **TSOA** - Framework TypeScript para APIs OpenAPI

### Banco de Dados

- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB

### Autenticação & Segurança

- **Clerk** - Plataforma de autenticação
- **CORS** - Cross-Origin Resource Sharing
- **Helmet** - Segurança HTTP headers

### Validação & Documentação

- **Zod** - Validação de esquemas TypeScript
- **Swagger UI** - Interface de documentação da API
- **OpenAPI 3.0** - Especificação da API

### Ferramentas de Desenvolvimento

- **TSX** - Execução rápida de TypeScript
- **Nodemon** - Hot reload para desenvolvimento
- **ESLint** - Linting de código
- **Prettier** - Formatação de código

## 📋 Pré-requisitos

- **Node.js** >= 18.0.0
- **MongoDB** >= 5.0
- **npm** ou **yarn**

## 🚀 Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/encurta_me_backend.git

# Entre no diretório
cd encurta_me_backend

# Instale as dependências
npm install
```

## ⚙️ Configuração

1. **Crie um arquivo `.env` na raiz do projeto:**

```env
# Servidor
PORT=8081
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/encurta_me
MONGODB_URI_TEST=mongodb://localhost:27017/encurta_me_test

# Clerk (Autenticação)
CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...

# URL Base
BASE_URL=http://localhost:8081
FRONTEND_URL=http://localhost:3000

# Redis (opcional)
REDIS_URL=redis://localhost:6379
```

2. **Configure o MongoDB:**
   - Certifique-se que o MongoDB está rodando
   - A conexão será feita automaticamente na inicialização

## 🎯 Uso

### Desenvolvimento

```bash
# Iniciar em modo desenvolvimento
npm run dev

# Gerar documentação Swagger
npm run tsoa

# Build do projeto
npm run build

# Iniciar em produção
npm start
```

### Acessos

- **API Base**: `http://localhost:8081/api`
- **Documentação Swagger**: `http://localhost:8081/api-docs`
- **Health Check**: `http://localhost:8081/`

## 📚 Documentação da API

### Principais Endpoints

#### 🔐 Autenticação

```http
POST /api/user/create
POST /api/user/create-with-clerk-webhook
```

#### 🔗 URLs

```http
POST /api/shorten          # Encurtar URL
GET  /api/{shortCode}       # Redirecionamento
GET  /api/urls/user/{userId} # URLs do usuário
DELETE /api/urls/{id}       # Deletar URL
```

#### 📊 Analytics

```http
GET /api/analytics/stats/{userId}        # Estatísticas gerais
GET /api/analytics/last-month/{userId}   # Estatísticas do último mês
GET /api/analytics/top-urls/{userId}     # URLs mais acessadas
```

#### 🔔 Notificações

```http
GET /api/notifications/{userId}          # Listar notificações
PUT /api/notifications/{id}/read         # Marcar como lida
```

### Exemplos de Uso

#### Encurtar uma URL

```bash
curl -X POST http://localhost:8081/api/shorten \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "originalUrl": "https://example.com/very-long-url",
    "customCode": "optional-custom-code"
  }'
```

#### Obter estatísticas

```bash
curl -X GET http://localhost:8081/api/analytics/stats/user123 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 📁 Estrutura do Projeto

```
src/
├── config/
│   └── mongodb.ts              # Configuração do MongoDB
├── controllers/
│   ├── erros/
│   │   └── http-erros.ts       # Classes de erro customizadas
│   ├── redirect-controller.ts  # Controller de redirecionamento
│   └── user/
│       └── user-controller.ts  # Controller de usuários
├── middleware/
│   ├── auth-middlaware.ts      # Middleware de autenticação
│   └── error-handler.ts        # Handler global de erros
├── models/
│   ├── shortened_urls-schema.ts # Schema de URLs encurtadas
│   └── user/
│       ├── notification-schema.ts # Schema de notificações
│       └── user-schema.ts      # Schema de usuários
├── routes/
│   ├── routes.ts              # Rotas geradas pelo TSOA
│   └── swagger/
│       └── swagger.json       # Especificação OpenAPI
├── services/
│   ├── shortened/
│   │   └── helpers/           # Helpers para URLs encurtadas
│   └── user/
│       ├── notification/      # Serviços de notificação
│       └── helpers/           # Helpers de usuário
└── server.ts                  # Arquivo principal do servidor
```

## 🔧 Scripts Disponíveis

```json
{
  "dev": "tsx watch src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js",
  "tsoa": "tsoa routes && tsoa spec"
}
```

## 🛡️ Middlewares

### Autenticação (`auth-middleware.ts`)

- Valida tokens Clerk
- Extrai informações do usuário
- Protege rotas privadas

### Error Handler (`error-handler.ts`)

- Captura erros globalmente
- Formata respostas de erro
- Log de erros para debug

### CORS

- Configurado para aceitar requests do frontend
- Headers personalizados permitidos
- Suporte a webhooks

## 📊 Modelos de Dados

### URL Encurtada

```typescript
interface IShortenedUrl {
  originalUrl: string
  shortCode: string
  userId: string
  clicks: number
  createdAt: Date
  updatedAt: Date
  isActive: boolean
}
```

### Usuário

```typescript
interface IUser {
  id: string
  email: string
  createdAt: Date
  updatedAt: Date
}
```

### Notificação

```typescript
interface INotification {
  userId: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  createdAt: Date
}
```

## 🚦 Status da API

### Health Check

```http
GET /
```

**Response:**

```json
{
  "status": "ok",
  "message": "Encurta.me API is running",
  "timestamp": "2025-10-08T10:30:00.000Z"
}
```

## 🧪 Testes

```bash
# Executar testes
npm test

# Executar testes em modo watch
npm run test:watch

# Cobertura de testes
npm run test:coverage
```

## 📈 Performance

- **Cache**: Redis para cache de URLs frequentes
- **Índices**: MongoDB otimizado com índices apropriados
- **Agregações**: Pipelines MongoDB para analytics
- **Compressão**: Gzip habilitado
- **Rate Limiting**: Proteção contra abuso

## 🔒 Segurança

- ✅ Autenticação JWT via Clerk
- ✅ Validação de entrada com Zod
- ✅ Sanitização de dados
- ✅ CORS configurado
- ✅ Rate limiting
- ✅ Headers de segurança com Helmet

## 🚀 Deploy

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 8081
CMD ["npm", "start"]
```

### Variáveis de Ambiente (Produção)

```env
NODE_ENV=production
PORT=8081
MONGODB_URI=mongodb+srv://...
CLERK_SECRET_KEY=sk_live_...
BASE_URL=https://api.encurta.me
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Robson** - [GitHub](https://github.com/seu-usuario)

## 🙏 Agradecimentos

- [Clerk](https://clerk.dev) - Plataforma de autenticação
- [TSOA](https://tsoa-community.github.io/docs/) - Framework TypeScript OpenAPI
- [MongoDB](https://www.mongodb.com/) - Banco de dados
- [Express.js](https://expressjs.com/) - Framework web

---

⭐ **Se este projeto te ajudou, considere dar uma estrela!**
