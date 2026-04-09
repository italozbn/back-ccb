import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import { ListaPresencaItem } from './lista-presenca-item.entity';

@Entity('lista_presenca')
export class ListaPresenca {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  cultoId: number;

  @Column({ length: 100 })
  servico: string;

  @Column({ length: 20 })
  data: string;

  @Column({ length: 10 })
  hora: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  atendidoPor: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  responsavel: string | null;

  @Column({ type: 'int', default: 0 })
  resumoMeninas: number;

  @Column({ type: 'int', default: 0 })
  resumoMeninos: number;

  @Column({ type: 'text', nullable: true })
  faltantes: string | null;

  @OneToMany(() => ListaPresencaItem, (item) => item.listaPresenca)
  pessoas: ListaPresencaItem[];
}
