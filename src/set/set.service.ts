import { Injectable, NotFoundException } from '@nestjs/common';
import {
  sets,
  categorie,
  categorieVanSet,
  onderdeel,
  onderdeelVanSet,
  setsVanUser,
} from '../drizzle/schema';
import { eq } from 'drizzle-orm';
import { DatabaseProvider, InjectDrizzle } from 'src/drizzle/drizzle.provider';
import { SetResponseDto } from './set.dto';

@Injectable()
export class SetService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) {}
  // -------------------------------------------------------
  // 🟦 1. Alle sets ophalen
  // -------------------------------------------------------
  async getAllSets() {
    return this.db.select().from(sets);
  }

  // -------------------------------------------------------
  // 🟦 2. Set met ID ophalen + categorieën + onderdelen
  // -------------------------------------------------------
  async getSetById(setId: number): Promise<SetResponseDto> {
  const [set] = await this.db
    .select()
    .from(sets)
    .where(eq(sets.setId, setId));

  if (!set) throw new NotFoundException(`Set ${setId} bestaat niet`);

  const categoriesVanSet = await this.db
    .select({
      categorieId: categorie.categorieId,
      categorieNaam: categorie.categorieNaam,
    })
    .from(categorieVanSet)
    .innerJoin(categorie, eq(categorie.categorieId, categorieVanSet.categorieId))
    .where(eq(categorieVanSet.setId, setId));

  const onderdelenVanSet = await this.db
    .select({
      onderdeelId: onderdeel.onderdeelId,
      onderdeelCode: onderdeel.onderdeelCode,
      onderdeelKleur: onderdeel.onderdeelKleur,
    })
    .from(onderdeelVanSet)
    .innerJoin(onderdeel, eq(onderdeel.onderdeelId, onderdeelVanSet.onderdeelId))
    .where(eq(onderdeelVanSet.setId, setId));

    const categoriesVanSetSafe = categoriesVanSet.map(c => ({
  categorieId: c.categorieId!,
  categorieNaam: c.categorieNaam!,
})) as { categorieId: number; categorieNaam: string }[];

const onderdelenVanSetSafe = onderdelenVanSet.map(o => ({
  onderdeelId: o.onderdeelId!,
  onderdeelCode: o.onderdeelCode!,
  onderdeelKleur: o.onderdeelKleur!,
})) as { onderdeelId: number; onderdeelCode: string; onderdeelKleur: string }[];


  // Map alles naar exact de DTO-namen en forceer non-null voor TS
  return {
  setId: set.setId!,
  naam: set.naam!,
  aantalStukken: set.aantalStukken!,
  isOfficieleSet: set.isOfficieleSet!,
  userID_opt: set.userIdOpt ?? null,
  omschrijvingOpt: set.omschrijvingOpt ?? null,
  setCode_opt: set.setCodeOpt ?? null,
  rating_opt: set.ratingOpt ?? null,
  categorie_opt: set.categorieOpt ?? null,
  leeftijdsCategorie_opt: set.leeftijdsCategorieOpt ?? null,
  categories: categoriesVanSet.map(c => ({
    categorieId: c.categorieId!,
    categorieNaam: c.categorieNaam!,
  })) as { categorieId: number; categorieNaam: string }[],
  onderdelen: onderdelenVanSet.map(o => ({
    onderdeelId: o.onderdeelId!,
    onderdeelCode: o.onderdeelCode!,
    onderdeelKleur: o.onderdeelKleur!,
  })) as { onderdeelId: number; onderdeelCode: string; onderdeelKleur: string }[],
} as SetResponseDto;

}


  // -------------------------------------------------------
  // 🟦 3. Sets per gebruiker ophalen (eigen sets)
  // -------------------------------------------------------
  async getSetsForUser(userId: number) {
    return this.db
      .select()
      .from(sets)
      .where(eq(sets.userIdOpt, userId));
  }

  // -------------------------------------------------------
  // 🟦 4. Sets op categorie (many-to-many)
  // -------------------------------------------------------
  async getSetsByCategorie(categorieId: number) {
    return this.db
      .select({
        setId: sets.setId,
        naam: sets.naam,
      })
      .from(categorieVanSet)
      .leftJoin(sets, eq(sets.setId, categorieVanSet.setId))
      .where(eq(categorieVanSet.categorieId, categorieId));
  }

  // -------------------------------------------------------
  // 🟦 5. Nieuwe set aanmaken
  // -------------------------------------------------------
  async createSet(dto: typeof sets.$inferInsert) {
    const insertResult = await this.db
      .insert(sets)
      .values(dto);
    const insertId = (insertResult as any).insertId;
    return this.getSetById(insertId);
  }

  // -------------------------------------------------------
  // 🟦 6. Set updaten
  // -------------------------------------------------------
  async updateSet(setId: number, dto: Partial<typeof sets.$inferInsert>) {
    await this.db.update(sets).set(dto).where(eq(sets.setId, setId));
    return this.getSetById(setId);
  }

  // -------------------------------------------------------
  // 🟦 7. Set verwijderen
  // -------------------------------------------------------
  async deleteSet(setId: number) {
    const result = await this.db.delete(sets).where(eq(sets.setId, setId));
    const affected = (result as any).rowsAffected ?? (result as any).affectedRows ?? 0;
    return { deleted: affected > 0 };
  }
  
  async getSetVanUserByUserId(userId: number): Promise<SetResponseDto[]> {
  const setVanUser = await this.db.query.setsVanUser.findMany({
    where: eq(setsVanUser.userId, userId),
    with: { set: true },
  });

  return setVanUser.map((fav) => {
    const s = fav.set;
    return {
      setId: s.setId,
      naam: s.naam,
      aantalStukken: s.aantalStukken,
      isOfficieleSet: s.isOfficieleSet,

      // map naar DTO property namen
      setCode_opt: s.setCodeOpt ?? null,
      rating_opt: s.ratingOpt ?? null,
      categorie_opt: s.categorieOpt ?? null,
      leeftijdsCategorie_opt: s.leeftijdsCategorieOpt ?? null,
      userID_opt: s.userIdOpt ?? null,
      omschrijvingOpt: s.omschrijvingOpt ?? null,

      // empty arrays voor relations
      categories: [],
      onderdelen: [],
    };
  });
}
}
