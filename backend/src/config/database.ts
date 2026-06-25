import { DataSource } from 'typeorm';
import * as path from 'path';
import { FileEntity } from '@modules/files/entities/file.entity';
import { SheetEntity } from '@modules/files/entities/sheet.entity';
import { RelationshipEntity } from '@modules/relationships/entities/relationship.entity';

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: path.join(__dirname, '../../', 'jacm_excel.db'),
  synchronize: process.env.NODE_ENV !== 'production',
  logging: false,
  entities: [FileEntity, SheetEntity, RelationshipEntity],
});
