import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';

// This is the most type-safe approach using NestJS's built-in types
interface CustomHttpExceptionResponse {
  success: false;
  message: string;
  error: any;
  timestamp: string;
  path: string;
}

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    const customResponse: CustomHttpExceptionResponse = {
      success: false,
      message: this.getErrorMessage(exceptionResponse),
      error: typeof exceptionResponse === 'string' ? null : exceptionResponse,
      timestamp: new Date().toISOString(),
      path: request.url,
    };

    response.status(status).json(customResponse);
  }

  private getErrorMessage(exceptionResponse: string | object): string {
    if (typeof exceptionResponse === 'string') {
      return exceptionResponse;
    }

    // Type guard to check if it's an object with message property
    if (
      typeof exceptionResponse === 'object' &&
      exceptionResponse !== null &&
      'message' in exceptionResponse
    ) {
      const message = (exceptionResponse as any).message;

      if (Array.isArray(message)) {
        return message.join(', ');
      }

      if (typeof message === 'string') {
        return message;
      }
    }

    return 'An error occurred';
  }
}