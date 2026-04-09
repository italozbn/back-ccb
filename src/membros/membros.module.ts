import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Aniversariante } from './entities/aniversariante.entity';
import { MembrosService } from './membros.service';
import { MembrosController } from './membros.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Aniversariante])],
  controllers: [MembrosController],
  providers: [MembrosService],
  exports: [MembrosService],
})
export class MembrosModule {}
