import { Injectable } from '@nestjs/common';
import { Local } from './locations.model';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable() // Marca a classe como injetável, permitindo ser usada como serviço
export class LocationsService {
    //injeção do modelo mongoose associado a coleção 'Local'
    constructor(@InjectModel('Local') private readonly locaisModel: Model<Local>) {}

    //método para criar um local no banco de dados
    async criarLocal(local: Local) {
        const novoLocal = new this.locaisModel({
            nome: local.nome,
            descricao: local.descricao,
            categoria: local.categoria,
            endereco: local.endereco,
            latitude: local.latitude,
            longitude: local.longitude,
            imagem: local.imagem,
            acessibilidade: local.acessibilidade,
            avaliacao: local.avaliacao || 0,
            caracteristicas: local.caracteristicas || []
        });
        //salva o documento no banco de dados
        const resultado = await novoLocal.save();
        return resultado;
    }

    //método para ler todos os locais do banco de dados
    async listarLocais() {
        const locais = await this.locaisModel.find().exec();
        return locais; //retorna a lista de locais encontrados
    }

    //método para buscar um local específico por ID
    async buscarLocalPorId(id: string): Promise<Local | null> {
        const local = await this.locaisModel.findById(id).exec();
        return local;
    }

    //método para atualizar os dados de um local pelo ID
    async atualizarLocal(id: string, dadosLocal: Local): Promise<boolean> {
        const localAtualizado = await this.locaisModel.findByIdAndUpdate(
            id, //critério de busca
            dadosLocal, //dados atualizados
            { new: true } //retorna o documento atualizado
        );
        //verificar se o documento foi localizado e atualizado
        if (!localAtualizado) {
            return false;
        }
        return true;
    }

    //método exclui um local pelo ID
    async excluirLocal(id: string): Promise<boolean> {
        const localExcluido = await this.locaisModel.findByIdAndDelete(id);

        //verifica se o local foi encontrado e excluído
        if (!localExcluido) {
            return false;
        }
        return true;
    }
}
