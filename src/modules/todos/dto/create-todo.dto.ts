import { IsString, IsOptional, IsEnum, IsDateString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TodoStatus } from '../entities/todo.entity';

export class CreateTodoDto {
  @ApiProperty({ example: 'Buy groceries' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Milk, Eggs, Bread', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ enum: TodoStatus, example: TodoStatus.PENDING, required: false })
  @IsEnum(TodoStatus)
  @IsOptional()
  status?: TodoStatus;

  @ApiProperty({ example: '2024-12-31T23:59:59.999Z', required: false })
  @IsDateString()
  @IsOptional()
  dueDate?: Date;
}