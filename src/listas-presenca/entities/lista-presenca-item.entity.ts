import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ListaPresenca } from './lista-presenca.entity';

@Entity('lista_presenca_item')
export class ListaPresencaItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  listaPresencaId: number;

  @Column()
  membroId: number;

  @Column({ length: 255 })
  nome: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  responsavel: string | null;

  @Column({ type: 'varchar', length: 1, nullable: true })
  sexo: string | null;

  @Column({ type: 'boolean', default: false })
  presente: boolean;

  @ManyToOne(() => ListaPresenca, (lista) => lista.pessoas, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'listaPresencaId' })
  listaPresenca: ListaPresenca;
}
