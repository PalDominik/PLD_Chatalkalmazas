import { Injectable } from '@nestjs/common';
import { CreatePrivateMessageDto } from './dto/create-private_message.dto.js';
import { UpdatePrivateMessageDto } from './dto/update-private_message.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PrivateMessageService {
constructor(private readonly db: PrismaService){}

  create(createPrivateMessageDto: CreatePrivateMessageDto) {
    return 'This action adds a new privateMessage';
  }

  findAll() {
    return `This action returns all privateMessage`;
  }

  findOne(id: number) {
    return `This action returns a #${id} privateMessage`;
  }

  update(id: number, updatePrivateMessageDto: UpdatePrivateMessageDto) {
    return `This action updates a #${id} privateMessage`;
  }

  remove(id: number) {
    return `This action removes a #${id} privateMessage`;
  }
}
