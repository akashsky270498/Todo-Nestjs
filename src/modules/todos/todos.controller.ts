import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, Put } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';
import { ResponseInterceptor } from '../../common/interceptors/response.interceptor';
import { TodoStatus } from './entities/todo.entity';

@ApiTags('todos')
@Controller('todos')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@UseInterceptors(ResponseInterceptor)
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  @ApiOperation({ summary: 'Create todo' })
  @ApiResponse({ status: 201, description: 'Todo created successfully' })
  async create(@Body() createTodoDto: CreateTodoDto, @CurrentUser() user: User) {
    const newTodo = await this.todosService.create(createTodoDto, user);
    return {
      data: newTodo,
      message: 'Todo created successfully',
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all todos for current user' })
  @ApiResponse({ status: 200, description: 'Todos retrieved successfully' })
  async findAll(@CurrentUser() user: User) {
    const allTodos = await this.todosService.findAll(user);
    return {
      data: allTodos,
      message: 'Todos retrieved successfully',
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get todo by ID' })
  @ApiResponse({ status: 200, description: 'Todo retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Todo not found' })
  async findOne(@Param('id') id: string, @CurrentUser() user: User) {
    const todo = await this.todosService.findOne(id, user);
    return {
      data: todo,
      message: 'Todo retrieved successfully',
    }
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update todo' })
  @ApiResponse({ status: 200, description: 'Todo updated successfully' })
  @ApiResponse({ status: 404, description: 'Todo not found' })
  async update(@Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto, @CurrentUser() user: User) {
    const updatedTodo = await this.todosService.update(id, updateTodoDto, user);
    return {
      data: updatedTodo,
      message: 'Todo updated successfully',
    };
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update todo status' })
  @ApiResponse({ status: 200, description: 'Todo status updated successfully' })
  @ApiResponse({ status: 404, description: 'Todo not found' })
  async updateStatus(@Param('id') id: string, @Body('status') status: TodoStatus, @CurrentUser() user: User) {
    const updatedTodo = await this.todosService.updateStatus(id, status, user);
    return {
      data: updatedTodo,
      message: 'Todo status updated successfully',
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete todo' })
  @ApiResponse({ status: 200, description: 'Todo deleted successfully' })
  @ApiResponse({ status: 404, description: 'Todo not found' })
  async remove(@Param('id') id: string, @CurrentUser() user: User) {
    const result = await this.todosService.remove(id, user);
    return {
      message: 'Todo deleted successfully',
    }
  }
}