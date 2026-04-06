import { Local } from './locations.model';
import { Model } from 'mongoose';
export declare class LocationsService {
    private readonly locaisModel;
    constructor(locaisModel: Model<Local>);
    criarLocal(local: Local): Promise<import("mongoose").Document<unknown, {}, Local, {}, {}> & Local & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    listarLocais(): Promise<(import("mongoose").Document<unknown, {}, Local, {}, {}> & Local & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    buscarLocalPorId(id: string): Promise<Local | null>;
    atualizarLocal(id: string, dadosLocal: Local): Promise<boolean>;
    excluirLocal(id: string): Promise<boolean>;
}
