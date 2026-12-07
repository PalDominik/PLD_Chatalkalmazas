import { Module } from '@nestjs/common';
import { PrivateMessageService } from './private_message.service.js';
import { PrivateMessageController } from './private_message.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [PrivateMessageController],
  providers: [PrivateMessageService],
})
export class PrivateMessageModule {}
