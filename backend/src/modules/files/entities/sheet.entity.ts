import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { FileEntity } from '@modules/files/entities';

@Entity('sheets')
export class SheetEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fileId: string;

  @ManyToOne(() => FileEntity, (file) => file.sheets, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'fileId' })
  file: FileEntity;

  @Column()
  name: string;

  @Column('int')
  rowCount: number;

  @Column('int')
  columnCount: number;

  @Column('simple-json')
  columns: any[];

  @CreateDateColumn()
  createdAt: Date;
}
