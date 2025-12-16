import {
  mysqlTable,
  int,
  varchar,
  boolean, primaryKey,
  json
} from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

//users
export const users = mysqlTable("user", {
  userId: int("userId").primaryKey().autoincrement(),
  voorNaam: varchar("voorNaam", { length: 255 }).notNull(),
  achterNaam: varchar("achterNaam", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  roles: json("roles").notNull(),
});

// Hoofdtabel voor alle sets
export const sets = mysqlTable('sets', {
  setId: int("setId").primaryKey().autoincrement(),
  naam: varchar("naam", { length: 255 }).notNull(),
  aantalStukken: int("aantalStukken").notNull(),
  isOfficieleSet: boolean("isOfficieleSet").notNull().default(true),

  // Velden voor officiële sets
  setCodeOpt: varchar("setCode_opt", { length: 255 }),
  ratingOpt: int("rating_opt"),
  categorieOpt: varchar("categorie_opt", { length: 255 }),
  leeftijdsCategorieOpt: varchar("leeftijdsCategorie_opt", {
    length: 255, }),

  // Velden voor eigen sets
  userIdOpt: int("userID_opt"),
  omschrijvingOpt: varchar("omschrijving_opt", {length: 500}),
});

// setVanUser
export const setsVanUser = mysqlTable(
  "setVanUser",
  {
    userId: int("userId").notNull(),
    setId: int("setId").notNull(),
  },
  (table) => ({
    pk: primaryKey(table.userId, table.setId),
  })
);

// wenslijst
export const wensLijst = mysqlTable("wensLijst", {
  userId: int("userId").primaryKey(),
});

export const wensLijstSet = mysqlTable(
  "wensLijstSet",
  {
    userId: int("userId").notNull(),
    setId: int("setId").notNull(),
  },
  (table) => ({
    pk: primaryKey(table.userId, table.setId),
  })
);



// categorie
export const categorie = mysqlTable("categorie", {
  categorieId: int("categorieId").primaryKey().autoincrement(),
  categorieNaam: varchar("categorieNaam", { length: 255 }).notNull(),
  beschrijving: varchar("beschrijving", {length: 500}),
});

//categorie van set
export const categorieVanSet = mysqlTable(
  "categorieVanSet",
  {
    setId: int("setId").notNull(),
    categorieId: int("categorieId").notNull(),
  },
  (table) => ({
    pk: primaryKey(table.setId, table.categorieId),
  })
);


// onderdelen
export const onderdeel = mysqlTable("onderdeel", {
  onderdeelId: int("onderdeelID").primaryKey().autoincrement(),
  onderdeelCode: varchar("onderdeelCode", { length: 255 }).notNull(),
  onderdeelKleur: varchar("onderdeelKleur", { length: 255 }).notNull(),
});



//onderdeel van set
export const onderdeelVanSet = mysqlTable(
  "onderdeelVanSet",
  {
    onderdeelId: int("onderdeelID").notNull(),
    setId: int("setId").notNull(),
  },
  (table) => ({
    pk: primaryKey(table.onderdeelId, table.setId),
  })
);


//relations
export const usersRelations = relations(users, ({ many, one }) => ({
  setVanUser: many(setsVanUser),
  wensLijst: one(wensLijst),
}));

export const setsRelations = relations(sets, ({ many }) => ({
  setVanUser: many(setsVanUser),
  categorieVanSet: many(categorieVanSet),
  onderdeelVanSet: many(onderdeelVanSet),
}));

export const setsVanUserRelations = relations(setsVanUser, ({ one }) => ({
  user: one(users, {
    fields: [setsVanUser.userId],
    references: [users.userId],
  }),
  set: one(sets, {
    fields: [setsVanUser.setId],
    references: [sets.setId],
  }),
}));

export const wensLijstSetRelations = relations(
  wensLijstSet,
  ({ one }) => ({
    wishlist: one(wensLijst, {
      fields: [wensLijstSet.userId],
      references: [wensLijst.userId],
    }),
    set: one(sets, {
      fields: [wensLijstSet.setId],
      references: [sets.setId],
    }),
  })
);


export const categorieRelations = relations(categorie, ({ many }) => ({
  categorieVanSet: many(categorieVanSet),
}));

export const categorieVanSetRelations = relations(
  categorieVanSet,
  ({ one }) => ({
    set: one(sets, {
      fields: [categorieVanSet.setId],
      references: [sets.setId],
    }),
    categorie: one(categorie, {
      fields: [categorieVanSet.categorieId],
      references: [categorie.categorieId],
    }),
  })
);

export const onderdeelRelations = relations(onderdeel, ({ many }) => ({
  onderdeelVanSet: many(onderdeelVanSet),
}));

export const onderdeelVanSetRelations = relations(
  onderdeelVanSet,
  ({ one }) => ({
    onderdeel: one(onderdeel, {
      fields: [onderdeelVanSet.onderdeelId],
      references: [onderdeel.onderdeelId],
    }),
    set: one(sets, {
      fields: [onderdeelVanSet.setId],
      references: [sets.setId],
    }),
  })
);

