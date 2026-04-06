"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let LocationsService = class LocationsService {
    locaisModel;
    constructor(locaisModel) {
        this.locaisModel = locaisModel;
    }
    async criarLocal(local) {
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
        const resultado = await novoLocal.save();
        return resultado;
    }
    async listarLocais() {
        const locais = await this.locaisModel.find().exec();
        return locais;
    }
    async buscarLocalPorId(id) {
        const local = await this.locaisModel.findById(id).exec();
        return local;
    }
    async atualizarLocal(id, dadosLocal) {
        const localAtualizado = await this.locaisModel.findByIdAndUpdate(id, dadosLocal, { new: true });
        if (!localAtualizado) {
            return false;
        }
        return true;
    }
    async excluirLocal(id) {
        const localExcluido = await this.locaisModel.findByIdAndDelete(id);
        if (!localExcluido) {
            return false;
        }
        return true;
    }
};
exports.LocationsService = LocationsService;
exports.LocationsService = LocationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)('Local')),
    __metadata("design:paramtypes", [mongoose_2.Model])
], LocationsService);
//# sourceMappingURL=locations.service.js.map