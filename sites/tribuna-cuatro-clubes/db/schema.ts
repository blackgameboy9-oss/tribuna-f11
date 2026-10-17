import {integer,sqliteTable,text,index,uniqueIndex} from 'drizzle-orm/sqlite-core';
export const chatMessages=sqliteTable('chat_messages',{
 id:integer('id').primaryKey({autoIncrement:true}),
 name:text('name').notNull(),body:text('body').notNull(),
 clientId:text('client_id').notNull(),requestId:text('request_id').notNull(),createdAt:integer('created_at').notNull()
},t=>[index('chat_client_created').on(t.clientId,t.createdAt),uniqueIndex('chat_request_unique').on(t.requestId)]);
export const pushSubscriptions=sqliteTable('push_subscriptions',{
 id:text('id').primaryKey(),subscription:text('subscription').notNull(),manageHash:text('manage_hash').notNull(),clubs:text('clubs').notNull(),options:text('options').notNull(),createdAt:integer('created_at').notNull(),updatedAt:integer('updated_at').notNull()
});
export const notificationState=sqliteTable('notification_state',{
 key:text('key').primaryKey(),body:text('body').notNull(),updatedAt:integer('updated_at').notNull()
});
export const notificationOutbox=sqliteTable('notification_outbox',{
 id:text('id').primaryKey(),body:text('body').notNull(),createdAt:integer('created_at').notNull()
},t=>[index('notification_outbox_created').on(t.createdAt)]);
export const pushDeliveries=sqliteTable('push_deliveries',{
 id:text('id').primaryKey(),state:text('state').notNull(),updatedAt:integer('updated_at').notNull()
},t=>[index('push_deliveries_updated').on(t.updatedAt)]);
