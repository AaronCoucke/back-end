import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { and, eq } from 'drizzle-orm';

import {
  users,
  sets,
  setsVanUser,
  wensLijstSet,
} from '../drizzle/schema';
import { CreateSetRequestDto, SetResponseDto } from 'src/set/set.dto';

import {
  PublicUserResponseDto,
  UpdateUserRequestDto,
  UserListResponseDto
} from './user.dto';
import { InjectDrizzle, DatabaseProvider } from 'src/drizzle/drizzle.provider';
import { plainToInstance } from 'class-transformer';
import { UpdateCustomSetDto } from 'src/set/set.dto';

@Injectable()
export class UserService {
  constructor(
      @InjectDrizzle()
      private readonly db: DatabaseProvider,
    ) {}

    async getAll(): Promise<UserListResponseDto> {
    const usersList = await this.db.query.users.findMany();
    const items = usersList.map((user) =>
      plainToInstance(PublicUserResponseDto, user, {
        excludeExtraneousValues: true,
      }),
    );
    return { users: items };
  }

  async updateById(
    id: number,
    changes: UpdateUserRequestDto,
  ): Promise<PublicUserResponseDto> {
    const [result] = await this.db
      .update(users)
      .set(changes)
      .where(eq(users.userId, id));

    if (result.affectedRows === 0) {
      throw new NotFoundException('No user with this id exists');
    }

    return this.getById(id);
  }

  // -------------------------
  // LOGIN
  // -------------------------
  async login(email: string, password: string) {
    const rows = await this.db.select().from(users).where(eq(users.email, email));
    if (rows.length === 0) throw new NotFoundException('Gebruiker niet gevonden');

    const user = rows[0];
    const ok = password == user.passwordHash;
    if (!ok) throw new BadRequestException('Ongeldig wachtwoord');

    const { passwordHash, ...rest } = user;
    return rest;
  }

  // -------------------------
  // GET USER BY ID
  // -------------------------
  async getById(id: number): Promise<PublicUserResponseDto> {
    const user = await this.db.query.users.findFirst({
      where: eq(users.userId, id),
    });
    if (!user) {
      throw new NotFoundException('No user with this id exists');
    }
    return plainToInstance(PublicUserResponseDto, user, {
      excludeExtraneousValues: true,
    });
  }

  // -------------------------
  // DELETE USER
  // -------------------------
  async deleteUser(id: number) {
    await this.db.delete(setsVanUser).where(eq(setsVanUser.userId, id));
    await this.db.delete(wensLijstSet).where(eq(wensLijstSet.userId, id));
    const res = await this.db.delete(users).where(eq(users.userId, id));
    return { deleted: (res as any).affectedRows > 0 };
  }

  // -------------------------
  // GET ALL SETS OF USER
  // -------------------------
  async getAllSetsForUser(userId: number) {
    // officiële sets verzameld
    const collected = await this.db
      .select()
      .from(setsVanUser)
      .leftJoin(sets, eq(sets.setId, setsVanUser.setId))
      .where(eq(setsVanUser.userId, userId));

    // eigen custom sets
    const custom = await this.db
      .select()
      .from(sets)
      .where(eq(sets.userIdOpt, userId));

    return { collected, custom };
  }

  // -------------------------
  // ADD / REMOVE SET TO USER
  // -------------------------
  async addSetToUser(userId: number, setId: number) {
    const existing = await this.db.insert(setsVanUser).values({
    userId,
    setId,
  });

    if (existing.length > 0) throw new ConflictException('Set al toegevoegd');

    await this.db.insert(setsVanUser).values({ userId, setId });
    return true;
  }

  async removeSetFromUser(userId: number, setId: number) {
  await this.db.delete(setsVanUser).where(
    and(eq(setsVanUser.userId, userId), eq(setsVanUser.setId, setId))
  );
    }

  // -------------------------
  // WISHLIST
  // -------------------------
  async getWishlist(userId: number) {
    const rows = await this.db
      .select()
      .from(wensLijstSet)
      .leftJoin(sets, eq(sets.setId, wensLijstSet.setId))
      .where(eq(wensLijstSet.userId, userId));

      const rawWishlistSets = rows.map((r) => r.sets);
    return rawWishlistSets.map(this.mapDbSetToSetResponseDto);
  }

  // Binnen een SetMapper.ts of binnen User.service.ts
  mapDbSetToSetResponseDto(dbSet: any): SetResponseDto | null {
    if (!dbSet) {
        return null;
    }

    // LET OP: Gebruik de veldnamen die je Drizzle/ORM werkelijk retourneert (met 'Opt')
    return {
        setId: dbSet.setId,
        naam: dbSet.naam,
        aantalStukken: dbSet.aantalStukken,
        isOfficieleSet: dbSet.isOfficieleSet,
        
        // **MAPPING VAN DE VELDNAMEN:**
        userID_opt: dbSet.userIdOpt,
        omschrijvingOpt: dbSet.omschrijvingOpt,
        setCode_opt: dbSet.setCodeOpt,
        rating_opt: dbSet.ratingOpt,
        categorie_opt: dbSet.categorieOpt,
        leeftijdsCategorie_opt: dbSet.leeftijdsCategorieOpt,
        
        // **INITIËREN VAN DE ONTBREKENDE ARRAY VELDEN (of vul ze correct aan):**
        categories: dbSet.categories || [], // Ga ervan uit dat deze leeg zijn als ze niet JOINED zijn
        onderdelen: dbSet.onderdelen || [], // Ga ervan uit dat deze leeg zijn als ze niet JOINED zijn
    } as SetResponseDto;
  }

  async addToWishlist(userId: number, setId: number) {
    const existing = await this.db.insert(wensLijstSet).values({
    userId: userId,
    setId: setId,
  });

    if (existing.length > 0) throw new ConflictException('Set staat al op de wenslijst');

    await this.db.insert(wensLijstSet).values({ userId, setId });
    return true ;
  }

  async removeFromWishlist(userId: number, setId: number) {
    const res = await this.db.delete(wensLijstSet).where(
    and(eq(wensLijstSet.userId, userId), eq(wensLijstSet.setId, setId))
  );
    return { deleted: (res as any).affectedRows > 0 };
  }

  async clearWishlist(userId: number) {
    const res = await this.db.delete(wensLijstSet).where(eq(wensLijstSet.userId, userId));
    return { deletedCount: (res as any).affectedRows ?? 0 };
  }

  // -------------------------
  // CUSTOM SETS
  // -------------------------
  async getCustomSets(userId: number) {
    return this.db.select().from(sets).where(eq(sets.userIdOpt, userId));
  }

  async createCustomSet(userId: number, dto: CreateSetRequestDto) {
    const result = await this.db.insert(sets).values({
      ...dto,
      isOfficieleSet: false,
      userIdOpt: userId,
    }).$returningId();

    const setId = result[0].setId;
    const rows = await this.db.select().from(sets).where(eq(sets.setId, setId));
    return rows[0];
  }

  async updateCustomSet(userId: number, setId: number, dto: UpdateCustomSetDto) {
    const rows = await this.db.select().from(sets).where(eq(sets.setId, setId));
    if (rows.length === 0) throw new NotFoundException('Set niet gevonden');
    if (rows[0].userIdOpt !== userId) throw new BadRequestException('Geen eigenaar');

    await this.db.update(sets).set(dto).where(eq(sets.setId, setId));
    const updated = await this.db.select().from(sets).where(eq(sets.setId, setId));
    return updated[0];
  }

  async deleteCustomSet(userId: number, setId: number) {
    const rows = await this.db.select().from(sets).where(eq(sets.setId, setId));
    if (rows.length === 0) throw new NotFoundException('Set niet gevonden');
    if (rows[0].userIdOpt !== userId) throw new BadRequestException('Geen eigenaar');

    await this.db.delete(sets).where(eq(sets.setId, setId));
    return { deleted: true };
  }
}
