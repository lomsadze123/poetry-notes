import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class NotesService {
  constructor(private readonly databaseService: DatabaseService) {}

  findAll() {
    return this.databaseService.note.findMany();
  }

  findOne(id: string) {
    return this.databaseService.note.findUnique({
      where: { id },
    });
  }

  create(createNoteDto: Prisma.NoteCreateInput) {
    return this.databaseService.note.create({
      data: createNoteDto,
    });
  }

  update(id: string, updateNoteDto: Prisma.NoteUpdateInput) {
    return this.databaseService.note.update({
      where: { id },
      data: updateNoteDto,
    });
  }

  remove(id: string) {
    return this.databaseService.note.delete({
      where: { id },
    });
  }
}
