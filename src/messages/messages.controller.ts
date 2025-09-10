import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { CreateMessageDto } from './dtos/create-message.dto';
import { MessagesService } from './messages.service';

@Controller('messages')
export class MessagesController {
//   messageService: MessageService;

//   constructor() {
//     this.messageService = new MessageService();
//   }

  constructor(public messagesService: MessagesService) {}

  @Get()
  listMessages() {
    return this.messagesService.findAll();
  }

  @Post()
  createMessage(@Body() body: CreateMessageDto) {
    // console.log(body);
    return this.messagesService.create(body.content)
  }

  @Get('/:id')
  async getMessage(@Param('id') id: string) {
    // console.log(id);
    // return this.messagesService.findOne(id);
    const message = await this.messagesService.findOne(id);

    if(!message) {
        throw new NotFoundException(`message with id:${id} not found`)
    }

    return message;
  }
}
