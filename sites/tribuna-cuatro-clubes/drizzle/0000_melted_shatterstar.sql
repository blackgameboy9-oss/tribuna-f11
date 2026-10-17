CREATE TABLE `chat_messages` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`body` text NOT NULL,
	`client_id` text NOT NULL,
	`request_id` text NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `chat_client_created` ON `chat_messages` (`client_id`,`created_at`);--> statement-breakpoint
CREATE UNIQUE INDEX `chat_request_unique` ON `chat_messages` (`request_id`);