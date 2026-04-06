import { Module } from '@nestjs/common';
import { LocationsService } from './locations.service';
import { LocationsController } from './locations.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { LocalSchema } from './locations.model';

//Este arquivo registra tudo que está relacionado ao domínio locais.

//A função de forFeature() é disponibilizar o schema do Mongoose neste módulo.

@Module({
  imports: [MongooseModule.forFeature([{ name: 'Local', schema: LocalSchema }])],
  controllers: [LocationsController],
  providers: [LocationsService],
})
export class LocationsModule {}
