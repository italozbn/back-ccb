import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Culto } from './entities/culto.entity';
import { CultosService } from './cultos.service';
import { CultosController } from './cultos.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Culto])],
  controllers: [CultosController],
  providers: [CultosService],
  exports: [CultosService],
})
export class CultosModule {}
