import { Response } from 'express';

export class ApiResponse<T = any> {
  public success: boolean;
  public message: string;
  public data?: T;
  public statusCode: number;

  constructor(statusCode: number, message: string, data?: T) {
    this.success = statusCode < 400;
    this.message = message;
    this.data = data;
    this.statusCode = statusCode;
  }

  send(res: Response): Response {
    return res.status(this.statusCode).json({
      success: this.success,
      message: this.message,
      data: this.data,
    });
  }

  static success<T>(resOrMsg: Response | string, messageOrData?: any, dataOrStatus?: any, statusCode = 200): any {
    if (typeof resOrMsg === 'string') {
      return new ApiResponse(statusCode, resOrMsg, messageOrData);
    }
    return new ApiResponse(typeof dataOrStatus === 'number' ? dataOrStatus : 200, messageOrData, dataOrStatus).send(resOrMsg as Response);
  }

  static error(resOrMsg: Response | string, message = 'Error', statusCode = 400): any {
    if (typeof resOrMsg === 'string') {
      return new ApiResponse(statusCode, resOrMsg);
    }
    return new ApiResponse(statusCode, message).send(resOrMsg as Response);
  }

  static created<T>(resOrMsg: Response | string, message?: string, data?: T): any {
    if (typeof resOrMsg === 'string') {
      return new ApiResponse(201, resOrMsg, message as any);
    }
    return new ApiResponse(201, message || 'Created', data).send(resOrMsg as Response);
  }

  static noContent(res: Response): Response {
    return res.status(204).send();
  }
}
