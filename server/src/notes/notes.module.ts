import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { NotesService } from './notes.service';
import { NotesController } from './notes.controller';

@Module({
  imports: [DatabaseModule],
  controllers: [NotesController],
  providers: [NotesService],
})
export class NotesModule {}
