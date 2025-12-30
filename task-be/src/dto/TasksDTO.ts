import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  Matches,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { TaskStatus } from 'src/enums/TasksEnum';

export class CreateTaskDto {
  @IsString({ message: 'Title must be a string' })
  @IsNotEmpty({ message: 'Title is required and cannot be empty' })
  @Matches(/.*\S.*/, { message: 'Title cannot contain only whitespace' })
  @Transform(({ value }) => value?.trim())
  title!: string;

  @IsString({ message: 'Description must be a string' })
  @IsNotEmpty({ message: 'Description is required and cannot be empty' })
  @Matches(/.*\S.*/, { message: 'Description cannot contain only whitespace' })
  @Transform(({ value }) => value?.trim())
  description!: string;

  @IsEnum(TaskStatus, { message: 'Status must be TODO, IN_PROGRESS, or DONE' })
  @IsOptional()
  status?: TaskStatus;
}

export class UpdateTaskDto {
  @IsString({ message: 'Title must be a string' })
  @IsNotEmpty({ message: 'Title cannot be empty' })
  @Matches(/.*\S.*/, { message: 'Title cannot contain only whitespace' })
  @Transform(({ value }) => value?.trim())
  @IsOptional()
  title?: string;

  @IsString({ message: 'Description must be a string' })
  @IsNotEmpty({ message: 'Description cannot be empty' })
  @Matches(/.*\S.*/, { message: 'Description cannot contain only whitespace' })
  @Transform(({ value }) => value?.trim())
  @IsOptional()
  description?: string;

  @IsEnum(TaskStatus, { message: 'Status must be TODO, IN_PROGRESS, or DONE' })
  @IsOptional()
  status?: TaskStatus;
}
