import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthController } from './health/health.controller';
import { SetModule } from './set/set.module';
import { ConfigModule } from '@nestjs/config';
import { DrizzleModule } from './drizzle/drizzle.module';
import { UserModule } from './user/user.module';
import configuration from './config/configuration';
import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { LoggerMiddleware } from './lib/logger.middleware';
import { AuthModule } from './auth/auth.module';
import { SessionModule } from './session/session.module';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './auth/guards/auth.guard';
import { RolesGuard } from './auth/guards/roles.guard';

@Module({
  imports: [SetModule, ConfigModule.forRoot({ isGlobal: true,}),
    ConfigModule.forRoot({load: [configuration],isGlobal: true,}),
    DrizzleModule,
    UserModule,
    AuthModule,
    SessionModule],
  controllers: [AppController, HealthController],
  providers: [AppService, {provide: APP_GUARD, useClass: AuthGuard,},
    {provide: APP_GUARD, useClass: RolesGuard,}],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*path');
  }
}

