import { Injectable } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-message.dto.js';
import { UpdateMessageDto } from './dto/update-message.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class MessagesService {
  constructor(private readonly db: PrismaService) {}
  
  
  unlike(msg_id: number, user_id: number) {
    return this.db.message.update(
      {
        where: {id: msg_id},
        data: {
          likedByUsers: {
            disconnect: {
              id: user_id
            }
          }
        }
      }
    )
  }
  
  like(msg_id: number, user_id: number) {
    return this.db.message.update(
      {
        where: { id: msg_id},
        data: {
          likedByUsers: {
            connect: {id: user_id}
        }
        }
      }
    )
  }

  create(createMessageDto: CreateMessageDto) {
    return 'This action adds a new message';
  }

  findAll() {
    return `This action returns all messages`;
  }

  findOne(id: number) {
    return `This action returns a #${id} message`;
  }

  update(id: number, updateMessageDto: UpdateMessageDto) {
    return `This action updates a #${id} message`;
  }

  remove(id: number) {
    return `This action removes a #${id} message`;
  }
}
