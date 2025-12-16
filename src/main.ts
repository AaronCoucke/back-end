import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { LogConfig, ServerConfig } from './config/configuration';
import { BadRequestException, ValidationError, ValidationPipe, Logger, } from '@nestjs/common';
import CustomLogger from './core/customLogger';
import { DrizzleQueryErrorFilter } from './drizzle/drizzle-query-error.filter';
import helmet from 'helmet';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { writeFileSync } from 'fs';




async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: process.env.LOG_DISABLED === 'true' ? false : undefined,
  });
  
  app.setGlobalPrefix('api');

  app.useLogger(new CustomLogger());

  app.use(helmet());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // verwijdert de properties die niet in de DTO staan
      forbidNonWhitelisted: true, // gooit fout als er foute properties binnenkomen
      forbidUnknownValues: true, // gooit fout bij onbekende types/waarden
      transform: true,
      exceptionFactory: (errors: ValidationError[] = []) => {
      const formattedErrors = errors.reduce((acc, err) => {
        acc[err.property] = Object.values(err.constraints || {});
        return acc;
      }, {} as Record<string, string[]>);

      return new BadRequestException({
        details: { body: formattedErrors },
      });
      },
    }),
  );

  const config = app.get(ConfigService<ServerConfig>);
  const port = config.get<number>('port')!;

  const log = config.get<LogConfig>('log')!;

  app.useLogger(
    new CustomLogger({
    logLevels: log.levels,
  }),
  );

  app.useGlobalFilters(new DrizzleQueryErrorFilter());

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Lego-Collection')
    .setDescription('The Lego-Collection API application')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('docs', app, document);

  writeFileSync('./openapi.json', JSON.stringify(document, null, 2));


  await app.listen(process.env.PORT ?? 3000, () => {
    new Logger().log('🚀 Server listening on http://127.0.0.1:3000');
  }); 

   if (!log.disabled) {
    app.useLogger(
      new CustomLogger({
        logLevels: log.levels,
      }),
    );
  }
}
bootstrap();
