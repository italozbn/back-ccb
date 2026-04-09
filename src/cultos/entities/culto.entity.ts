import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('culto')
export class Culto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  dia: string;

  @Column({ length: 10 })
  hora: string;

  @Column({ length: 100 })
  servico: string;

  @Column({ length: 50 })
  tipoServico: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  atendidoPor: string | null;

  @Column({ type: 'text', nullable: true })
  resumo: string | null;

  @Column({ type: 'text', nullable: true })
  hinos: string | null;

  @Column({ type: 'text', nullable: true })
  palavra: string | null;

  @Column({ type: 'int', nullable: true })
  quantidadeMeninos: number | null;

  @Column({ type: 'int', nullable: true })
  quantidadeMeninas: number | null;
}
