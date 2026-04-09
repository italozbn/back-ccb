import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aniversariante } from './entities/aniversariante.entity';
import { CreateMembroDto } from './dto/create-membro.dto';

/** Formata Data para YYYY-MM-DD (front espera dataNascimento nesse formato) */
function toDataNascimento(val: Date | string | null): string | null {
  if (val == null) return null;
  const d = typeof val === 'string' ? new Date(val) : val;
  if (isNaN(d.getTime())) return null;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Linha crua do MySQL (nomes podem vir como Id, Data; normalizamos para id, data) */
type RowAniversariante = {
  id?: number;
  Id?: number;
  data?: Date | string | null;
  Data?: Date | string | null;
  nome: string;
  responsavel: string | null;
};

function rowToResponse(row: RowAniversariante) {
  const id = row.id ?? row.Id
  return {
    id: id,
    nome: row.nome ?? '',
    responsavel: row.responsavel != null ? String(row.responsavel) : null,
    dataNascimento: toDataNascimento((row.Data ?? row.data) ?? null),
    sexo: null as string | null,
  };
}

@Injectable()
export class MembrosService {
  constructor(
    @InjectRepository(Aniversariante)
    private readonly repo: Repository<any>,
  ) {}

  async create(dto: CreateMembroDto) {
    const data = dto.dataNascimento
      ? new Date(dto.dataNascimento + 'T00:00:00')
      : null;
    const ent = this.repo.create({
      nome: dto.nome,
      responsavel: dto.responsavel ?? null,
      data,
    });
    const saved = await this.repo.save(ent);
    const raw = await this.repo.query(
      'SELECT Id AS id, Data AS data, nome, responsavel FROM aniversariante WHERE Id = ? LIMIT 1',
      [saved.id],
    ) as RowAniversariante[];
    return rowToResponse(raw[0]);
  }

  async findAll(): Promise<ReturnType<typeof rowToResponse>[]> {
    const rows = await this.repo.query(
      'SELECT * FROM aniversariante ORDER BY Id ASC',
    ) as RowAniversariante[];
    return rows.map(rowToResponse);
  }

  async findOne(id: number): Promise<ReturnType<typeof rowToResponse> | null> {
    const rows = await this.repo.query(
      'SELECT Id AS id, Data AS data, nome, responsavel FROM aniversariante WHERE Id = ? LIMIT 1',
      [id],
    ) as RowAniversariante[];
    const row = rows[0];
    return row ? rowToResponse(row) : null;
  }

  async remove(id: number): Promise<void> {
    await this.repo.query('DELETE FROM aniversariante WHERE Id = ?', [id]);
  }
}
