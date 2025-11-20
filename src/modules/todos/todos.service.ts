import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo, TodoStatus } from './entities/todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private todosRepository: Repository<Todo>,
  ) {}

  async create(createTodoDto: CreateTodoDto, user: User): Promise<Todo> {
    const todo = this.todosRepository.create({
      ...createTodoDto,
      user,
    });

    const savedTodo = await this.todosRepository.save(todo);
    
    return savedTodo;
  }

  async findAll(user: User): Promise<Todo[]> {
    const todos = await this.todosRepository.find({
      where: { user: { id: user.id } },
      order: { createdAt: 'DESC' },
    });
    
    return todos;
  }

  async findOne(id: string, user: User): Promise<Todo> {
    const todo = await this.todosRepository.findOne({
      where: { id, user: { id: user.id } },
      relations: ['user'],
    });

    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    return todo;
  }

  async update(id: string, updateTodoDto: UpdateTodoDto, user: User): Promise<Todo> {
    const todo = await this.todosRepository.findOne({
      where: { id, user: { id: user.id } },
    });

    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    await this.todosRepository.update(id, updateTodoDto);
    const updatedTodo = await this.todosRepository.findOneOrFail({ where: { id } });

    return updatedTodo;
  }

  async remove(id: string, user: User): Promise<void> {
    const todo = await this.todosRepository.findOne({
      where: { id, user: { id: user.id } },
    });

    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    await this.todosRepository.delete(id);

  }

  async updateStatus(id: string, status: TodoStatus, user: User): Promise<{ todo: Todo; message: string }> {
    const todo = await this.todosRepository.findOne({
      where: { id, user: { id: user.id } },
    });

    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    await this.todosRepository.update(id, { status });
    const updatedTodo = await this.todosRepository.findOneOrFail({ where: { id } });

    return {
      todo: updatedTodo,
      message: 'Todo status updated successfully',
    };
  }
}