import { INestApplication } from '@nestjs/common';
import {
    DatabaseProvider,
    DrizzleAsyncProvider,
} from '../src/drizzle/drizzle.provider';
import { createTestApp } from './helpers/create-app';
import { seedSets, clearSets, SETS_SEED } from './seeds/sets';
import request from 'supertest';
import { clearUsers, seedUsers } from './seeds/users';
import { login, loginAdmin } from './helpers/login';
import testAuthHeader from './helpers/testAuthHeader';



describe('Sets', () => {
  let app: INestApplication;
  let drizzle: DatabaseProvider;
  let userAuthToken: string;
  let adminToken: string;

  const url = '/api/sets'; 

  beforeAll(async () => {
    app = await createTestApp();
    drizzle = app.get(DrizzleAsyncProvider);

    await seedUsers(app, drizzle);
    await seedSets(drizzle);

    userAuthToken = await login(app);
    adminToken = await loginAdmin(app);
  });

  afterAll(async () => {
    await clearSets(drizzle);
    await clearUsers(drizzle);
    await app.close();
  });

  describe('GET /api/sets', () => {
  it('should 200 and return all sets', () => {
    return request(app.getHttpServer())
      .get(url)
      .auth(userAuthToken, { type: 'bearer' })
      .expect(200)
      .expect({ items: SETS_SEED });
  });
  testAuthHeader(() => request(app.getHttpServer()).get(url));
});

describe('GET /api/sets/:id', () => {
  it('should return a single set by id', async () => {
    const response = await request(app.getHttpServer())
      .get(`${url}/1`)
      .auth(userAuthToken, { type: 'bearer' });

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual(SETS_SEED[0]);
  });
});

describe('GET /api/sets/:id (not found)', () => {
  it('should return 404 if set does not exist', async () => {
    await request(app.getHttpServer())
      .get(`${url}/999`)
      .auth(userAuthToken, { type: 'bearer' })
      .expect(404);
  });
});

describe('POST /api/sets (admin)', () => {
  it('should create a new set when admin', async () => {
    const newSet = {
      naam: 'New Test Set',
      aantalStukken: 123,
      isOfficieleSet: true,
      omschrijvingOpt: 'A brand new test set',
      setCodeOpt: '99999',
      ratingOpt: 4,
    };

    const response = await request(app.getHttpServer())
      .post(url)
      .auth(adminToken, { type: 'bearer' })
      .send(newSet);

    expect(response.statusCode).toBe(201);
    expect(response.body.naam).toBe(newSet.naam);
  });
});

describe('POST /api/sets (user forbidden)', () => {
  it('should return 403 for normal user', async () => {
    await request(app.getHttpServer())
      .post(url)
      .auth(userAuthToken, { type: 'bearer' })
      .send({
        naam: 'Forbidden Set',
        aantalStukken: 50,
        isOfficieleSet: false,
      })
      .expect(403);
  });
});

describe('DELETE /api/sets/:id (admin)', () => {
  it('should delete set when admin', async () => {
    await request(app.getHttpServer())
      .delete(`${url}/2`)
      .auth(adminToken, { type: 'bearer' })
      .expect(204);

    await request(app.getHttpServer())
      .get(`${url}/2`)
      .auth(userAuthToken, { type: 'bearer' })
      .expect(404);
  });
});

describe('POST /api/sets validation', () => {
  it('should return 400 for invalid payload', async () => {
    await request(app.getHttpServer())
      .post(url)
      .auth(adminToken, { type: 'bearer' })
      .send({
        naam: '',
        aantalStukken: -5,
      })
      .expect(400);
  });
});
});
