import { Controller, Body, Post, Get, Put, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { LocationsService } from './locations.service';
import type { Local } from './locations.model';

// Configuração do multer para upload de imagens
const storage = diskStorage({
  destination: './public/uploads',
  filename: (req, file, callback) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = extname(file.originalname);
    callback(null, `local-${uniqueSuffix}${ext}`);
  },
});

@Controller('locais') //define a rota base
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  //define o endpoint POST para criar um novo local com upload de imagem
  @Post()
  @UseInterceptors(FileInterceptor('imagem', { storage }))
  async criarLocal(
    @Body() local: any,
    @UploadedFile() imagem: Express.Multer.File,
  ): Promise<Local> {
    // Se houver imagem, adicionar o caminho ao objeto local
    if (imagem) {
      local.imagem = `/uploads/${imagem.filename}`;
    }
    
    // Converter strings para tipos apropriados
    if (local.latitude) local.latitude = parseFloat(local.latitude);
    if (local.longitude) local.longitude = parseFloat(local.longitude);
    if (local.avaliacao) local.avaliacao = parseFloat(local.avaliacao);
    if (typeof local.caracteristicas === 'string') {
      local.caracteristicas = local.caracteristicas.split(',').map((c: string) => c.trim());
    }
    
    let resp = await this.locationsService.criarLocal(local);
    return resp;
  }

  //define o endpoint GET para listar todos os locais
  @Get()
  async listarTodosLocais(): Promise<Local[]> {
    return this.locationsService.listarLocais();
  }

  //define o endpoint GET para buscar um local específico por ID
  @Get(':id')
  async buscarLocalPorId(@Param('id') id: string): Promise<Local | null> {
    return this.locationsService.buscarLocalPorId(id);
  }

  //define o endpoint PUT para alterar um local com upload de imagem
  @Put(':id')
  @UseInterceptors(FileInterceptor('imagem', { storage }))
  async atualizarLocal(
    @Param('id') id: string,
    @Body() local: any,
    @UploadedFile() imagem: Express.Multer.File,
  ): Promise<{ mensagem: string }> {
    // Se houver nova imagem, adicionar o caminho ao objeto local
    if (imagem) {
      local.imagem = `/uploads/${imagem.filename}`;
    }
    
    // Converter strings para tipos apropriados
    if (local.latitude) local.latitude = parseFloat(local.latitude);
    if (local.longitude) local.longitude = parseFloat(local.longitude);
    if (local.avaliacao) local.avaliacao = parseFloat(local.avaliacao);
    if (typeof local.caracteristicas === 'string') {
      local.caracteristicas = local.caracteristicas.split(',').map((c: string) => c.trim());
    }
    
    const atualizado = await this.locationsService.atualizarLocal(id, local);
    if (atualizado) {
      return { mensagem: 'Local atualizado com sucesso' };
    } else {
      return { mensagem: 'Local não encontrado' };
    }
  }

  //define o endpoint DELETE para excluir um local
  @Delete(':id')
  async excluirLocal(
    @Param('id') id: string): Promise<{ mensagem: string }> {
    const excluido = await this.locationsService.excluirLocal(id);
    if (excluido) {
      return { mensagem: 'Local excluído com sucesso' };
    } else {
      return { mensagem: 'Local não encontrado' };
    }
  }
}
