ALTER TABLE `sets` RENAME COLUMN `isOfficiëleSet` TO `isOfficieleSet`;--> statement-breakpoint
ALTER TABLE `user` MODIFY COLUMN `roles` json NOT NULL;