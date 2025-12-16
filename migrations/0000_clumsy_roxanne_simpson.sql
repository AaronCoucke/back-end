CREATE TABLE `sets` (
	`set_id` serial AUTO_INCREMENT NOT NULL,
	`naam` varchar(255) NOT NULL,
	`aantal_stukken` int NOT NULL,
	`is_officiele_set` boolean NOT NULL DEFAULT false,
	`set_code` varchar(50),
	`rating` float,
	`categorie` varchar(100),
	`leeftijds_categorie` varchar(20),
	`user_id` int,
	`omschrijving` varchar(500),
	CONSTRAINT `sets_set_id` PRIMARY KEY(`set_id`)
);
