import { Injectable } from '@nestjs/common';
import { Todo } from './todo.model';

@Injectable()
export class TodosService {
  private todos: Todo[] = [];
  private idCounter = 1;

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo | undefined {
    return this.todos.find((todo) => todo.id === id);
  }

  create(title: string): Todo {
    const newTodo: Todo = {
      id: this.idCounter++,
      title,
      completed: false,
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: number, updateData: Partial<Todo>): Todo | undefined {
    const todo = this.findOne(id);
    if (todo) {
      Object.assign(todo, updateData);
    }
    return todo;
  }

  remove(id: number): boolean {
    const index = this.todos.findIndex((todo) => todo.id === id);
    if (index === -1) return false;
    this.todos.splice(index, 1);
    return true;
  }
}
