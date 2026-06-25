import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { SheetEntity } from '@modules/files/entities';

@Entity('files')
export class FileEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  originalName: string;

  @Column()
  mimeType: string;

  @Column('bigint')
  size: number;

  @Column()
  filePath: string;

  @Column('simple-json')
  metadata: {
    sheetCount: number;
    totalRows: number;
    columns: any[];
    format: string;
    uploadedAt: Date;
  };

  @Column({ default: 'active' })
  status: string;

  @OneToMany(() => SheetEntity, (sheet) => sheet.file, { cascade: true })
  sheets: SheetEntity[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
