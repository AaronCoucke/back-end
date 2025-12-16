import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe, BadRequestException, ValidationError } from '@nestjs/common';
import { AppModule } from '../../src/app.module';
import helmet from 'helmet';
import { DrizzleQueryErrorFilter } from '../../src/drizzle/drizzle-query-error.filter';

export async function createTestApp(): Promise<INestApplication> {
  const moduleRef = await Test.createTestingModule({
    imports: [AppModule],   
  }).compile();

  const app = moduleRef.createNestApplication();

  app.setGlobalPrefix('api');

  app.use(helmet());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: true,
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

  app.useGlobalFilters(new DrizzleQueryErrorFilter());

  await app.init();
  return app;
}
