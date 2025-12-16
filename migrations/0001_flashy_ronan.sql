CREATE TABLE `categorie` (
	`categorieId` int AUTO_INCREMENT NOT NULL,
	`categorieNaam` varchar(255) NOT NULL,
	`beschrijving` varchar(500),
	CONSTRAINT `categorie_categorieId` PRIMARY KEY(`categorieId`)
);
--> statement-breakpoint
CREATE TABLE `categorieVanSet` (
	`setId` int NOT NULL,
	`categorieId` int NOT NULL,
	CONSTRAINT `categorieVanSet_setId_categorieId_pk` PRIMARY KEY(`setId`,`categorieId`)
);
--> statement-breakpoint
CREATE TABLE `onderdeel` (
	`onderdeelID` int AUTO_INCREMENT NOT NULL,
	`onderdeelCode` varchar(255) NOT NULL,
	`onderdeelKleur` varchar(255) NOT NULL,
	CONSTRAINT `onderdeel_onderdeelID` PRIMARY KEY(`onderdeelID`)
);
--> statement-breakpoint
CREATE TABLE `onderdeelVanSet` (
	`onderdeelID` int NOT NULL,
	`setId` int NOT NULL,
	CONSTRAINT `onderdeelVanSet_onderdeelID_setId_pk` PRIMARY KEY(`onderdeelID`,`setId`)
);
--> statement-breakpoint
CREATE TABLE `setVanUser` (
	`userId` int NOT NULL,
	`setId` int NOT NULL,
	CONSTRAINT `setVanUser_userId_setId_pk` PRIMARY KEY(`userId`,`setId`)
);
--> statement-breakpoint
CREATE TABLE `user` (
	`userId` int AUTO_INCREMENT NOT NULL,
	`voorNaam` varchar(255) NOT NULL,
	`achterNaam` varchar(255) NOT NULL,
	`email` varchar(255) NOT NULL,
	`password_hash` varchar(255) NOT NULL,
	`roles` varchar(255) NOT NULL,
	CONSTRAINT `user_userId` PRIMARY KEY(`userId`),
	CONSTRAINT `user_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `wensLijst` (
	`userId` int NOT NULL,
	CONSTRAINT `wensLijst_userId` PRIMARY KEY(`userId`)
);
--> statement-breakpoint
CREATE TABLE `wensLijstSet` (
	`userId` int NOT NULL,
	`setId` int NOT NULL,
	CONSTRAINT `wensLijstSet_userId_setId_pk` PRIMARY KEY(`userId`,`setId`)
);
--> statement-breakpoint
ALTER TABLE `sets` RENAME COLUMN `set_id` TO `setId`;--> statement-breakpoint
ALTER TABLE `sets` RENAME COLUMN `aantal_stukken` TO `aantalStukken`;--> statement-breakpoint
ALTER TABLE `sets` RENAME COLUMN `is_officiele_set` TO `isOfficiëleSet`;--> statement-breakpoint
ALTER TABLE `sets` RENAME COLUMN `set_code` TO `setCode_opt`;--> statement-breakpoint
ALTER TABLE `sets` RENAME COLUMN `rating` TO `rating_opt`;--> statement-breakpoint
ALTER TABLE `sets` RENAME COLUMN `categorie` TO `categorie_opt`;--> statement-breakpoint
ALTER TABLE `sets` RENAME COLUMN `leeftijds_categorie` TO `leeftijdsCategorie_opt`;--> statement-breakpoint
ALTER TABLE `sets` RENAME COLUMN `user_id` TO `userID_opt`;--> statement-breakpoint
ALTER TABLE `sets` RENAME COLUMN `omschrijving` TO `omschrijving_opt`;--> statement-breakpoint
ALTER TABLE `sets` DROP PRIMARY KEY;--> statement-breakpoint
ALTER TABLE `sets` MODIFY COLUMN `setId` int AUTO_INCREMENT NOT NULL;--> statement-breakpoint
ALTER TABLE `sets` MODIFY COLUMN `isOfficiëleSet` boolean NOT NULL DEFAULT true;--> statement-breakpoint
ALTER TABLE `sets` MODIFY COLUMN `setCode_opt` varchar(255);--> statement-breakpoint
ALTER TABLE `sets` MODIFY COLUMN `rating_opt` int;--> statement-breakpoint
ALTER TABLE `sets` MODIFY COLUMN `categorie_opt` varchar(255);--> statement-breakpoint
ALTER TABLE `sets` MODIFY COLUMN `leeftijdsCategorie_opt` varchar(255);--> statement-breakpoint
ALTER TABLE `sets` ADD PRIMARY KEY(`setId`);