import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Culto } from './entities/culto.entity';
import { CreateCultoDto } from './dto/create-culto.dto';

const OPCOES_SERVICO: { value: string; label: string }[] = [
  { value: 'culto', label: 'Culto' },
  { value: 'santa_ceia', label: 'Santa Ceia' },
  { value: 'jovens', label: 'Culto de Jovens e menores' },
  { value: 'mocidade', label: 'Reunião para a mocidade' },
  { value: 'auxiliares', label: 'Reunião de auxiliares' },
  { value: 'administracao', label: 'Reunião Administração' },
];

@Injectable()
export class CultosService {
  constructor(
    @InjectRepository(Culto)
    private readonly repo: Repository<Culto>,
  ) {}

  private formatarDia(dia: string): string {
    if (!dia) return dia;
    if (/^\d{4}-\d{2}-\d{2}$/.test(dia)) {
      const [y, m, d] = dia.split('-');
      return `${d}/${m}/${y}`;
    }
    return dia;
  }

  private getServicoLabel(tipoServico: string): string {
    return OPCOES_SERVICO.find((o) => o.value === tipoServico)?.label ?? tipoServico;
  }

  async create(dto: CreateCultoDto): Promise<Culto> {
    const dia = this.formatarDia(dto.dia);
    const servico = this.getServicoLabel(dto.tipoServico);
    const culto = this.repo.create({
      ...dto,
      dia,
      servico,
    });
    return this.repo.save(culto);
  }

  async findAll(): Promise<Culto[]> {
    return this.repo.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number): Promise<Culto | null> {
    return this.repo.findOne({ where: { id } });
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
