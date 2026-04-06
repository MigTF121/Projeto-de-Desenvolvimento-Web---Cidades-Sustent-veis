// Script para popular o banco de dados com dados iniciais
const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const dbName = 'ecomap';

const locaisIniciais = [
    {
        nome: "Parque Ibirapuera",
        descricao: "Um dos maiores parques urbanos de São Paulo, com áreas verdes extensas, lagos, trilhas para caminhada e espaços culturais. Ideal para caminhadas, piqueniques e contato com a natureza no centro da cidade.",
        categoria: "parque",
        endereco: "Av. Pedro Álvares Cabral, Vila Mariana, São Paulo - SP",
        latitude: -23.5873,
        longitude: -46.6573,
        imagem: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&q=80",
        acessibilidade: "facil",
        avaliacao: 4.8,
        caracteristicas: ["Estacionamento", "Banheiros", "Trilhas", "Ciclovia", "Áreas de piquenique"]
    },
    {
        nome: "Trilha do Pico da Neblina",
        descricao: "A trilha mais desafiadora do Brasil leva ao ponto mais alto do país. Atravessa a floresta amazônica com paisagens impressionantes e biodiversidade única.",
        categoria: "trilha",
        endereco: "Parque Nacional do Pico da Neblina, Amazonas",
        latitude: 0.8904,
        longitude: -66.0017,
        imagem: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
        acessibilidade: "dificil",
        avaliacao: 4.9,
        caracteristicas: ["Guia obrigatório", "Camping", "Vista panorâmica"]
    },
    {
        nome: "Praia de Lopes Mendes",
        descricao: "Considerada uma das praias mais bonitas do Brasil, localizada em Ilha Grande. Areia branca e fina, mar cristalino e vegetação preservada.",
        categoria: "praia",
        endereco: "Ilha Grande, Angra dos Reis - RJ",
        latitude: -23.1667,
        longitude: -44.2667,
        imagem: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
        acessibilidade: "moderado",
        avaliacao: 5.0,
        caracteristicas: ["Mergulho", "Surf", "Trilha de acesso"]
    },
    {
        nome: "Cachoeira do Tabuleiro",
        descricao: "A cachoeira mais alta de Minas Gerais com 273 metros de queda livre. Localizada na Serra do Espinhaço, oferece paisagens de tirar o fôlego.",
        categoria: "cachoeira",
        endereco: "Conceição do Mato Dentro - MG",
        latitude: -19.0333,
        longitude: -43.4167,
        imagem: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80",
        acessibilidade: "moderado",
        avaliacao: 4.7,
        caracteristicas: ["Trilha", "Área para banho", "Mirantes", "Camping"]
    },
    {
        nome: "Jardim Botânico do Rio de Janeiro",
        descricao: "Fundado em 1808, abriga mais de 6.500 espécies de plantas brasileiras e estrangeiras. Patrimônio histórico e cultural.",
        categoria: "jardim_botanico",
        endereco: "Rua Jardim Botânico, 1008 - Rio de Janeiro - RJ",
        latitude: -22.9667,
        longitude: -43.225,
        imagem: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80",
        acessibilidade: "facil",
        avaliacao: 4.9,
        caracteristicas: ["Estacionamento", "Lanchonete", "Banheiros", "Acessibilidade", "Visitas guiadas"]
    },
    {
        nome: "Reserva da Biosfera da Mata Atlântica",
        descricao: "A maior reserva de Mata Atlântica do mundo, reconhecida pela UNESCO. Protege milhares de espécies endêmicas.",
        categoria: "area_preservacao",
        endereco: "Abrange 17 estados brasileiros",
        latitude: -23.5505,
        longitude: -46.6333,
        imagem: "https://images.unsplash.com/photo-1511497584788-876760111969?w=800&q=80",
        acessibilidade: "moderado",
        avaliacao: 4.8,
        caracteristicas: ["Centros de visitantes", "Trilhas educativas", "Pesquisa científica"]
    }
];

async function popularBanco() {
    const client = new MongoClient(url);

    try {
        await client.connect();
        console.log('✅ Conectado ao MongoDB');

        const db = client.db(dbName);
        const colecao = db.collection('locais');

        // Limpar coleção existente
        await colecao.deleteMany({});
        console.log('🗑️  Coleção limpa');

        // Inserir dados iniciais
        const resultado = await colecao.insertMany(locaisIniciais);
        console.log(`✅ ${resultado.insertedCount} locais inseridos com sucesso!`);

        // Listar os locais inseridos
        const locais = await colecao.find({}).toArray();
        console.log('\n📍 Locais cadastrados:');
        locais.forEach((loc, index) => {
            console.log(`${index + 1}. ${loc.nome} (${loc.categoria})`);
        });

    } catch (error) {
        console.error('❌ Erro ao popular banco de dados:', error);
    } finally {
        await client.close();
        console.log('\n🔌 Conexão fechada');
    }
}

popularBanco();
