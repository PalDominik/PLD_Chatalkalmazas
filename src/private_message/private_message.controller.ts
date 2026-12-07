import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PrivateMessageService } from './private_message.service.js';
import { CreatePrivateMessageDto } from './dto/create-private_message.dto.js';
import { UpdatePrivateMessageDto } from './dto/update-private_message.dto.js';

@Controller('private-message')
export class PrivateMessageController {
  constructor(private readonly privateMessageService: PrivateMessageService) {}

  @Post()
  create(@Body() createPrivateMessageDto: CreatePrivateMessageDto) {
    return this.privateMessageService.create(createPrivateMessageDto);
  }

  @Get()
  findAll() {
    return this.privateMessageService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.privateMessageService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePrivateMessageDto: UpdatePrivateMessageDto) {
    return this.privateMessageService.update(+id, updatePrivateMessageDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.privateMessageService.remove(+id);
  }
}
