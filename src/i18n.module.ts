import path from 'node:path';
import { Global, Module } from '@nestjs/common';
import {
	AcceptLanguageResolver,
	HeaderResolver,
	I18nModule as I18n,
	QueryResolver,
} from 'nestjs-i18n';

@Global()
@Module({
	imports: [
		I18n.forRoot({
			fallbackLanguage: 'ru',
			loaderOptions: {
				path: path.join('locale'),
				watch: true,
			},
			resolvers: [
				{ use: QueryResolver, options: ['lang'] },
				AcceptLanguageResolver,
				new HeaderResolver(['x-lang']),
			],
		}),
	],
	providers: [],
	exports: [],
})
export class I18nModule {}
