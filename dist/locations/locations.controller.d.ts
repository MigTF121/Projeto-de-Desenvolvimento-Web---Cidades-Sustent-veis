import { LocationsService } from './locations.service';
import type { Local } from './locations.model';
export declare class LocationsController {
    private readonly locationsService;
    constructor(locationsService: LocationsService);
    criarLocal(local: any, imagem: Express.Multer.File): Promise<Local>;
    listarTodosLocais(): Promise<Local[]>;
    buscarLocalPorId(id: string): Promise<Local | null>;
    atualizarLocal(id: string, local: any, imagem: Express.Multer.File): Promise<{
        mensagem: string;
    }>;
    excluirLocal(id: string): Promise<{
        mensagem: string;
    }>;
}
