import { HttpException } from '@nestjs/common';
import { I18nContext } from 'nestjs-i18n';
import { HttpExceptionConstructor, ThrowI18nExceptionOption } from '../types';

export const i18nException = (
	exception: HttpExceptionConstructor,
	{ messageKey, descriptionKey }: ThrowI18nExceptionOption
): HttpException => {
	const i18n = I18nContext.current();
	const options = {
		lang: i18n?.lang,
	};
	const message: string = i18n?.t(messageKey, options) ?? messageKey;
	const description: string = i18n?.t(descriptionKey, options) ?? descriptionKey;
	return new exception(message, { description: description });
};
