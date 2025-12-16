import { INestApplication } from '@nestjs/common';
import { AuthService } from '../../src/auth/auth.service';
import { DatabaseProvider } from '../../src/drizzle/drizzle.provider';
import { users } from '../../src/drizzle/schema';
import { Role } from '../../src/auth/roles';

export async function seedUsers(
  app: INestApplication,
  drizzle: DatabaseProvider,
) {
  const authService = app.get(AuthService);
  const passwordHash = await authService.hashPassword('12345678');

  await drizzle.insert(users).values([
    {
      voorNaam: 'Test',
      achterNaam: 'User',
      email: 'test.user@hogent.be',
      passwordHash: passwordHash,
      roles: [Role.USER],
      userId: 1,
    },
    {
      voorNaam: 'Admin',
      achterNaam: 'User',
      email: 'admin.user@hogent.be',
      passwordHash,
      roles: [Role.ADMIN, Role.USER],
      userId: 2,
    },
  ]);
}

export async function clearUsers(drizzle: DatabaseProvider) {
  await drizzle.delete(users);
}