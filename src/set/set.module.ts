import { Module } from '@nestjs/common';
import { SetController } from './set.controller';
import { SetService } from './set.service';

import { DrizzleModule } from '../drizzle/drizzle.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [DrizzleModule, AuthModule],
  controllers: [SetController],
  providers: [SetService],
})
export class SetModule {}