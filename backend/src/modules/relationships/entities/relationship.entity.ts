import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('relationships')
export class RelationshipEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fromSheetId: string;

  @Column()
  toSheetId: string;

  @Column()
  fromColumn: string;

  @Column()
  toColumn: string;

  @Column()
  type: 'ONE_TO_ONE' | 'ONE_TO_MANY' | 'MANY_TO_MANY';

  @Column({ default: true })
  isManual: boolean = true;

  @Column({ nullable: true })
  similarity?: number;

  @Column({ type: 'simple-json', nullable: true })
  metadata?: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date = new Date();
}
