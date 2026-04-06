# Ecomap - Sistema de Locais Ecológicos

Projeto desenvolvido com NestJS e MongoDB para gerenciar locais ecológicos.

## 📋 Pré-requisitos

- Node.js (versão 18 ou superior)
- MongoDB instalado e rodando localmente na porta 27017
- npm ou yarn

## 🚀 Instalação

1. Instale as dependências:
```bash
npm install
```

2. Certifique-se de que o MongoDB está rodando:
```bash
# No Linux/Mac
sudo systemctl start mongod

# Ou inicie manualmente
mongod
```

3. Popular o banco de dados com dados iniciais:
```bash
npm run seed
```

## 🏃 Executando o projeto

### Modo de desenvolvimento (com hot-reload)
```bash
npm run start:dev
```

### Modo de produção
```bash
npm run build
npm run start:prod
```

O servidor estará disponível em: `http://localhost:3000`

## 📁 Estrutura do Projeto

```
ecomap-nestjs/
├── src/
│   ├── locations/              # Módulo de locais ecológicos
│   │   ├── locations.controller.ts   # Rotas da API (com upload)
│   │   ├── locations.service.ts      # Lógica de negócio
│   │   ├── locations.model.ts        # Schema do MongoDB
│   │   └── locations.module.ts       # Módulo NestJS
│   ├── app.module.ts           # Módulo principal
│   └── main.ts                 # Arquivo de inicialização
├── public/                     # Arquivos estáticos (frontend)
│   ├── index.html             # Página principal
│   ├── css/                   # Estilos
│   ├── js/                    # Scripts
│   ├── images/                # Imagens do site
│   └── uploads/               # Imagens enviadas pelos usuários
└── package.json
```

## 🔌 Endpoints da API

### Locais

- **GET** `/locais` - Lista todos os locais
- **GET** `/locais/:id` - Busca um local específico por ID
- **POST** `/locais` - Cria um novo local (com upload de imagem)
- **PUT** `/locais/:id` - Atualiza um local existente (com upload de imagem)
- **DELETE** `/locais/:id` - Remove um local

### Exemplo de requisição POST (com FormData):

```javascript
const formData = new FormData();
formData.append('nome', 'Parque Ibirapuera');
formData.append('descricao', 'Um dos maiores parques urbanos de São Paulo');
formData.append('categoria', 'parque');
formData.append('endereco', 'Av. Pedro Álvares Cabral, Vila Mariana, São Paulo - SP');
formData.append('latitude', -23.5873);
formData.append('longitude', -46.6573);
formData.append('acessibilidade', 'facil');
formData.append('avaliacao', 4.8);
formData.append('caracteristicas', 'Estacionamento, Banheiros, Trilhas');
formData.append('imagem', arquivoImagem); // File object

fetch('http://localhost:3000/locais', {
  method: 'POST',
  body: formData
});
```

## 🗄️ Banco de Dados

O projeto utiliza MongoDB local. A conexão é configurada para:
- **Host**: localhost
- **Porta**: 27017
- **Database**: ecomap
- **Collection**: locais

### Campos do Modelo (em Português):

```typescript
{
  nome: string;              // Nome do local (obrigatório)
  descricao: string;         // Descrição detalhada (obrigatório)
  categoria: string;         // Categoria do local (obrigatório)
  endereco?: string;         // Endereço (opcional)
  latitude: number;          // Latitude (obrigatório)
  longitude: number;         // Longitude (obrigatório)
  imagem?: string;           // Caminho da imagem no servidor (opcional)
  acessibilidade: string;    // Nível de acessibilidade (padrão: "moderado")
  avaliacao: number;         // Avaliação (padrão: 0)
  caracteristicas: string[]; // Array de características (padrão: [])
}
```

## 🌐 Frontend

O frontend está localizado na pasta `public/` e é servido automaticamente pelo NestJS.

Acesse em: `http://localhost:3000`

### Funcionalidades:
- ✅ Listagem de locais ecológicos
- ✅ Filtros por categoria
- ✅ Busca por nome, descrição ou localização
- ✅ Visualização em mapa interativo (Leaflet)
- ✅ Formulário para adicionar novos locais
- ✅ **Upload de imagens** (arquivos locais)
- ✅ Modal com detalhes completos de cada local
- ✅ **Botão de Editar** no modal
- ✅ **Botão de Excluir** no modal (com confirmação)
- ✅ Formulário de edição pré-preenchido

## 🛠️ Tecnologias Utilizadas

### Backend
- NestJS 11.0.1
- MongoDB
- Mongoose 8.20.1
- Multer (upload de arquivos)
- TypeScript 5.7.3

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)
- Leaflet 1.9.4 (mapas interativos)

## ✨ Novas Funcionalidades

### 1. **Campos em Português**
Todos os campos da API e do banco de dados foram traduzidos:
- `name` → `nome`
- `description` → `descricao`
- `category` → `categoria`
- `address` → `endereco`
- `image_url` → `imagem`
- `accessibility` → `acessibilidade`
- `rating` → `avaliacao`
- `features` → `caracteristicas`

### 2. **Upload de Imagens**
- Usuários podem fazer upload de imagens diretamente do computador
- Imagens são salvas na pasta `public/uploads/`
- Nomes de arquivo únicos gerados automaticamente
- Suporte para JPG, PNG, GIF
- Limite recomendado: 5MB

### 3. **Editar Local**
- Botão "✏️ Editar" no modal de detalhes
- Formulário pré-preenchido com dados atuais
- Possibilidade de alterar imagem ou manter a existente
- Atualização via PUT na API

### 4. **Excluir Local**
- Botão "🗑️ Excluir" no modal de detalhes
- Confirmação antes de excluir
- Exclusão permanente do banco de dados
- Feedback visual após exclusão

## 📝 Observações

- Certifique-se de que o MongoDB está rodando antes de iniciar o servidor
- A aplicação utiliza a porta 3000 por padrão
- Os dados são persistidos no MongoDB (não mais no localStorage)
- CORS está habilitado para permitir requisições do frontend
- Imagens enviadas ficam armazenadas em `public/uploads/`

## 🐛 Troubleshooting

### MongoDB não conecta
Verifique se o serviço está rodando:
```bash
sudo systemctl status mongod
```

### Porta 3000 já está em uso
Altere a porta no arquivo `src/main.ts` ou defina a variável de ambiente:
```bash
PORT=3001 npm run start:dev
```

### Erro ao fazer upload de imagem
Verifique se a pasta `public/uploads/` existe e tem permissões de escrita:
```bash
mkdir -p public/uploads
chmod 755 public/uploads
```

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais.

---

## 🎯 Resumo das Melhorias

| Funcionalidade | Status |
|----------------|--------|
| Campos em português | ✅ Implementado |
| Upload de imagens | ✅ Implementado |
| Editar local | ✅ Implementado |
| Excluir local | ✅ Implementado |
| API REST completa | ✅ Implementado |
| Interface responsiva | ✅ Implementado |
| Mapa interativo | ✅ Implementado |

**Desenvolvido com ❤️ usando NestJS e MongoDB**
