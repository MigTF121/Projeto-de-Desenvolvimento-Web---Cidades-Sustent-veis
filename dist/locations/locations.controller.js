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
exports.LocationsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const locations_service_1 = require("./locations.service");
const storage = (0, multer_1.diskStorage)({
    destination: './public/uploads',
    filename: (req, file, callback) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = (0, path_1.extname)(file.originalname);
        callback(null, `local-${uniqueSuffix}${ext}`);
    },
});
let LocationsController = class LocationsController {
    locationsService;
    constructor(locationsService) {
        this.locationsService = locationsService;
    }
    async criarLocal(local, imagem) {
        if (imagem) {
            local.imagem = `/uploads/${imagem.filename}`;
        }
        if (local.latitude)
            local.latitude = parseFloat(local.latitude);
        if (local.longitude)
            local.longitude = parseFloat(local.longitude);
        if (local.avaliacao)
            local.avaliacao = parseFloat(local.avaliacao);
        if (typeof local.caracteristicas === 'string') {
            local.caracteristicas = local.caracteristicas.split(',').map((c) => c.trim());
        }
        let resp = await this.locationsService.criarLocal(local);
        return resp;
    }
    async listarTodosLocais() {
        return this.locationsService.listarLocais();
    }
    async buscarLocalPorId(id) {
        return this.locationsService.buscarLocalPorId(id);
    }
    async atualizarLocal(id, local, imagem) {
        if (imagem) {
            local.imagem = `/uploads/${imagem.filename}`;
        }
        if (local.latitude)
            local.latitude = parseFloat(local.latitude);
        if (local.longitude)
            local.longitude = parseFloat(local.longitude);
        if (local.avaliacao)
            local.avaliacao = parseFloat(local.avaliacao);
        if (typeof local.caracteristicas === 'string') {
            local.caracteristicas = local.caracteristicas.split(',').map((c) => c.trim());
        }
        const atualizado = await this.locationsService.atualizarLocal(id, local);
        if (atualizado) {
            return { mensagem: 'Local atualizado com sucesso' };
        }
        else {
            return { mensagem: 'Local não encontrado' };
        }
    }
    async excluirLocal(id) {
        const excluido = await this.locationsService.excluirLocal(id);
        if (excluido) {
            return { mensagem: 'Local excluído com sucesso' };
        }
        else {
            return { mensagem: 'Local não encontrado' };
        }
    }
};
exports.LocationsController = LocationsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('imagem', { storage })),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "criarLocal", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "listarTodosLocais", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "buscarLocalPorId", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('imagem', { storage })),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "atualizarLocal", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "excluirLocal", null);
exports.LocationsController = LocationsController = __decorate([
    (0, common_1.Controller)('locais'),
    __metadata("design:paramtypes", [locations_service_1.LocationsService])
], LocationsController);
//# sourceMappingURL=locations.controller.js.map