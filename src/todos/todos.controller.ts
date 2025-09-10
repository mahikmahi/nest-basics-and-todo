import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { TodosService } from './todos.service';
import { Todo } from './todo.model';
import { ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('todos')
@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Get()
  @ApiResponse({ status: 200, description: 'Get all todos', type: [Todo] })
  getAll(): Todo[] {
    return this.todosService.findAll();
  }

  @Get(':id')
  @ApiResponse({ status: 200, description: 'Get a todo by ID', type: Todo })
  getOne(@Param('id') id: string): Todo | undefined {
    return this.todosService.findOne(+id);
  }

  @Post()
  @ApiBody({ schema: { example: { title: 'Learn NestJS' } } })
  @ApiResponse({ status: 201, description: 'Create a todo', type: Todo })
  create(@Body('title') title: string) {
    return this.todosService.create(title);
  }

  @Put(':id')
  @ApiBody({ schema: { example: { completed: true } } })
  @ApiResponse({ status: 200, description: 'Update a todo', type: Todo })
  update(@Param('id') id: string, @Body() body: Partial<Todo>) {
    return this.todosService.update(+id, body);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Delete a todo' })
  remove(@Param('id') id: string): { deleted: boolean } {
    return { deleted: this.todosService.remove(+id) };
  }
}
