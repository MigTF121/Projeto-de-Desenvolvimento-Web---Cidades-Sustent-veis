//Esse arquivo define como os dados dos locais ecológicos serão armazenados no MongoDB.
import * as mongoose from 'mongoose';

//define o esquema para o modelo Local
export const LocalSchema = new mongoose.Schema({
    //campos do tipo string
    nome: { type: String, required: true },
    descricao: { type: String, required: true },
    categoria: { type: String, required: true },
    endereco: { type: String },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    imagem: { type: String }, // Caminho da imagem no servidor
    acessibilidade: { type: String, default: 'moderado' },
    avaliacao: { type: Number, default: 0 },
    caracteristicas: { type: [String], default: [] }
}, { collection: 'locais', timestamps: true }); // Nome da coleção no banco

//define a interface TypeScript que representa um documento Local
//garante a tipagem ao manipular os documentos.
export interface Local extends mongoose.Document {
    id: string;
    nome: string;
    descricao: string;
    categoria: string;
    endereco?: string;
    latitude: number;
    longitude: number;
    imagem?: string;
    acessibilidade: string;
    avaliacao: number;
    caracteristicas: string[];
}
