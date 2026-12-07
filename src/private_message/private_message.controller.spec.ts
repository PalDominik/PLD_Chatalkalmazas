import { Test, TestingModule } from '@nestjs/testing';
import { PrivateMessageController } from './private_message.controller.js';
import { PrivateMessageService } from './private_message.service.js';

describe('PrivateMessageController', () => {
  let controller: PrivateMessageController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PrivateMessageController],
      providers: [PrivateMessageService],
    }).compile();

    controller = module.get<PrivateMessageController>(PrivateMessageController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
