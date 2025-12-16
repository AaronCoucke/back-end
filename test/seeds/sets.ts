// /test/seeds/places.ts
import { DatabaseProvider } from '../../src/drizzle/drizzle.provider';
import { categorie, categorieVanSet, onderdeel, onderdeelVanSet, sets, setsVanUser, wensLijst, wensLijstSet } from '../../src/drizzle/schema';

export const SETS_SEED = [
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
];

export const SETS_VAN_USER_SEED = [
    { userId: 1, setId: 1 },
    { userId: 2, setId: 2 },
];

export const CATEGORIE_SEED = [
    { id: 1, categorieNaam: 'Test Category', beschrijving: 'Voor testen' },
];

export const CATEGORIE_VAN_SET_SEED = [
    { setId: 1, categorieId: 1 },
];

export const ONDERDELEN_SEED = [
    { id: 1, onderdeelCode: 'T-001', onderdeelKleur: 'Zwart' },
];

export const ONDERDELEN_VAN_SET_SEED = [
    { onderdeelId: 1, setId: 1 },
];

export const WENSLIJST_VAN_USER_SEED = [
    { userId: 1 },
];

export const WENSLIJST_SET_VAN_USER_SEED = [
    { userId: 1, setId: 2 },
];

export async function seedSets(drizzle: DatabaseProvider) {
  await drizzle.insert(sets).values(SETS_SEED);
  await drizzle.insert(setsVanUser).values(SETS_VAN_USER_SEED);
  await drizzle.insert(categorie).values(CATEGORIE_SEED);
  await drizzle.insert(categorieVanSet).values(CATEGORIE_VAN_SET_SEED);
  await drizzle.insert(onderdeel).values(ONDERDELEN_SEED);
  await drizzle.insert(onderdeelVanSet).values(ONDERDELEN_VAN_SET_SEED);
  await drizzle.insert(wensLijst).values(WENSLIJST_VAN_USER_SEED);
  await drizzle.insert(wensLijstSet).values(WENSLIJST_SET_VAN_USER_SEED);
}

export async function clearSets(drizzle: DatabaseProvider) {
  await drizzle.delete(sets);
  await drizzle.delete(setsVanUser);
  await drizzle.delete(categorie);
  await drizzle.delete(categorieVanSet);
  await drizzle.delete(onderdeel);
  await drizzle.delete(onderdeelVanSet);
  await drizzle.delete(wensLijst);
  await drizzle.delete(wensLijstSet);
}
