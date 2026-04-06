import * as mongoose from 'mongoose';
export declare const LocalSchema: mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    collection: string;
    timestamps: true;
}, {
    nome: string;
    descricao: string;
    categoria: string;
    latitude: number;
    longitude: number;
    acessibilidade: string;
    avaliacao: number;
    caracteristicas: string[];
    endereco?: string | null | undefined;
    imagem?: string | null | undefined;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    nome: string;
    descricao: string;
    categoria: string;
    latitude: number;
    longitude: number;
    acessibilidade: string;
    avaliacao: number;
    caracteristicas: string[];
    endereco?: string | null | undefined;
    imagem?: string | null | undefined;
} & mongoose.DefaultTimestampProps>, {}, mongoose.ResolveSchemaOptions<{
    collection: string;
    timestamps: true;
}>> & mongoose.FlatRecord<{
    nome: string;
    descricao: string;
    categoria: string;
    latitude: number;
    longitude: number;
    acessibilidade: string;
    avaliacao: number;
    caracteristicas: string[];
    endereco?: string | null | undefined;
    imagem?: string | null | undefined;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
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
