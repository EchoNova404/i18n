import { I18nContext } from 'nestjs-i18n';

export const i18nKey = (key: string): string | undefined => {
	const i18n = I18nContext.current();
	const options = {
		lang: i18n?.lang,
	};
	return i18n?.t(key, options);
};
