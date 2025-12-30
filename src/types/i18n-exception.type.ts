import { HttpException, HttpExceptionOptions } from '@nestjs/common';

export type HttpExceptionConstructor = new (
	objectOrError?: any,
	descriptionOrOptions?: string | HttpExceptionOptions
) => HttpException;

export interface ThrowI18nExceptionOption {
	messageKey: string;
	descriptionKey: string;
}
