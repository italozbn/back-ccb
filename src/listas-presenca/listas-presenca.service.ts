import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ListaPresenca } from './entities/lista-presenca.entity';
import { ListaPresencaItem } from './entities/lista-presenca-item.entity';
import { CreateListaPresencaDto } from './dto/create-lista-presenca.dto';

@Injectable()
export class ListasPresencaService {
  constructor(
    @InjectRepository(ListaPresenca)
    private readonly repo: Repository<ListaPresenca>,
    @InjectRepository(ListaPresencaItem)
    private readonly itemRepo: Repository<ListaPresencaItem>,
  ) {}

  async create(dto: CreateListaPresencaDto) {
    const lista = this.repo.create({
      cultoId: dto.cultoId,
      servico: dto.servico,
      data: dto.data,
      hora: dto.hora,
      atendidoPor: dto.atendidoPor ?? null,
      responsavel: dto.responsavel ?? null,
      resumoMeninas: dto.resumo?.meninas ?? 0,
      resumoMeninos: dto.resumo?.meninos ?? 0,
      faltantes: dto.faltantes?.length ? JSON.stringify(dto.faltantes) : null,
    });
    const saved = await this.repo.save(lista);
    if (dto.pessoas?.length) {
      const itens = dto.pessoas.map((p) =>
        this.itemRepo.create({
          listaPresencaId: saved.id,
          membroId: p.membroId,
          nome: p.nome,
          responsavel: p.responsavel ?? null,
          sexo: p.sexo ?? null,
          presente: p.presente,
        }),
      );
      await this.itemRepo.save(itens);
    }
    return this.findOne(saved.id);
  }

  async findAll() {
    return this.repo.find({
      relations: ['pessoas'],
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['pessoas'],
    });
  }
}
