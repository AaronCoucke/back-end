import { drizzle } from 'drizzle-orm/mysql2';
import * as mysql from 'mysql2/promise';
import * as schema from './schema';
import * as argon2 from 'argon2';
export enum Role {
  USER = 'user',
  ADMIN = 'admin',
}

async function hashPassword(password: string): Promise<string> {
  return argon2.hash(password, {
    type: argon2.argon2id,
    hashLength: 32, 
    timeCost: 2,
    memoryCost: 2 ** 16,
  });
}

// Parse DATABASE_URL from environment variables
const parseConnectionString = (connectionString: string) => {
  const url = new URL(connectionString);
  return {
    host: url.hostname,
    port: parseInt(url.port || '3306'),
    user: url.username,
    password: url.password,
    database: url.pathname.slice(1),
  };
};

const connectionConfig = parseConnectionString(process.env.DATABASE_URL || '');

const connection = mysql.createPool({
  ...connectionConfig,
  connectionLimit: 5,
});

const db = drizzle({
  client: connection,
  schema,
  mode: 'default',
});

async function resetDatabase() {
  console.log('🗑️ Resetting database...');
  try {
    // Delete child/relationship tables first to avoid FK / PK conflicts
    await db.delete(schema.wensLijstSet);
    await db.delete(schema.onderdeelVanSet);
    await db.delete(schema.categorieVanSet);
    await db.delete(schema.setsVanUser);
    // Then delete dependent tables
    await db.delete(schema.wensLijst);
    await db.delete(schema.onderdeel);
    await db.delete(schema.categorie);
    // Finally delete primary tables
    await db.delete(schema.sets);
    await db.delete(schema.users);

    console.log('✅ Database reset completed\n');
  } catch (error) {
    console.log('ℹ️ Database reset skipped (some tables may not exist yet)\n');
  }
}

async function seedDatabase() {
  console.log('🌱 Seeding database...');

  // Users
  console.log('👤 Inserting users...');
  await db.insert(schema.users).values([
    {
      voorNaam: 'Jan',
      achterNaam: 'Peeters',
      email: 'jan@example.com',
      passwordHash: await hashPassword('password123'),
      roles: [Role.ADMIN, Role.USER],
    },
    {
      voorNaam: 'Emma',
      achterNaam: 'Janssens',
      email: 'emma@example.com',
      passwordHash: await hashPassword('hash456'),
      roles: [Role.USER],
    },
  ]);
  console.log('✅ Users inserted');

  // Sets
  console.log('🧱 Inserting sets...');
  await db.insert(schema.sets).values([
    {
      naam: 'LEGO Millennium Falcon',
      aantalStukken: 7541,
      isOfficieleSet: true,
      omschrijvingOpt: 'Ultimate Collector Series',
      setCodeOpt: '75192',
      ratingOpt: 5,
    },
    {
      naam: 'Custom Spaceship MOC',
      aantalStukken: 389,
      isOfficieleSet: false,
      omschrijvingOpt: 'Zelf ontworpen ruimteschip',
      categorieOpt: 'Sci-Fi',
    },
  ]);
  console.log("🧱 Sets inserted");

  //setVanUser
  await db.insert(schema.setsVanUser).values([
    { userId: 1, setId: 1 },
    { userId: 1, setId: 2 },
    { userId: 2, setId: 1 },
  ]);
  console.log("🔗 setVanUser inserted");

  //categorie
  await db.insert(schema.categorie).values([
    { categorieNaam: "Star Wars", beschrijving: "Star Wars model sets" },
    { categorieNaam: "Science Fiction", beschrijving: "Ruimte en sci-fi sets" },
    { categorieNaam: "Custom", beschrijving: "Gebruiker gemaakte MOCs" },
  ]);
  console.log("🏷️ Categories inserted");

  //categorieVanSet
   await db.insert(schema.categorieVanSet).values([
    { setId: 1, categorieId: 1 },
    { setId: 2, categorieId: 2 },
    { setId: 2, categorieId: 3 },
  ]);
  console.log("🔖 categorieVanSet inserted");

  await db.insert(schema.onderdeel).values([
    { onderdeelCode: "3001", onderdeelKleur: "Zwart" },
    { onderdeelCode: "3002", onderdeelKleur: "Grijs" },
    { onderdeelCode: "5423", onderdeelKleur: "Rood" },
  ]);
  console.log("⚙️ onderdelen inserted");

  //onderdeelVanSet
  await db.insert(schema.onderdeelVanSet).values([
    { onderdeelId: 1, setId: 1 },
    { onderdeelId: 2, setId: 1 },
    { onderdeelId: 3, setId: 2 },
  ]);
  console.log("🧩 onderdeelVanSet inserted");

  //wenslijst
  await db.insert(schema.wensLijst).values({
    userId: 1,
  });
  console.log("🎁 wensLijst created");

   await db.insert(schema.wensLijstSet).values([
    {
      userId: 1,
      setId: 1,
    },
    {
      userId: 1,
      setId: 2,
    },
  ]);
  console.log("🎁  ➡️  🧱 wishlist sets inserted");


  console.log('✅ Database seeding completed successfully!');
}

async function main() {
  console.log('🌱 Starting database seeding...\n');
  try {
    await resetDatabase();
    await seedDatabase();
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    throw error;
  }
}

main()
  .then(async () => {
    try {
      await connection.end();
    } catch (error) {
      console.error('Error closing connection:', error);
    }
    process.exit(0);
  })
  .catch(async (e) => {
    console.error(e);
    try {
      await connection.end();
    } catch (error) {
      console.error('Error closing connection:', error);
    }
    process.exit(1);
  });