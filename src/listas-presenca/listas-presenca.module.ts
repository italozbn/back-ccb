import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListaPresenca } from './entities/lista-presenca.entity';
import { ListaPresencaItem } from './entities/lista-presenca-item.entity';
import { ListasPresencaService } from './listas-presenca.service';
import { ListasPresencaController } from './listas-presenca.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([ListaPresenca, ListaPresencaItem]),
  ],
  controllers: [ListasPresencaController],
  providers: [ListasPresencaService],
  exports: [ListasPresencaService],
})
export class ListasPresencaModule {}
