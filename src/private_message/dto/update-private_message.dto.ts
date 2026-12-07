import { PartialType } from '@nestjs/mapped-types';
import { CreatePrivateMessageDto } from './create-private_message.dto.js';

export class UpdatePrivateMessageDto extends PartialType(CreatePrivateMessageDto) {}
