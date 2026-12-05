import {integer,sqliteTable,text} from "drizzle-orm/sqlite-core";
export const records=sqliteTable("geo_records",{id:text("id").primaryKey(),kind:text("kind").notNull(),payload:text("payload").notNull(),updatedAt:text("updated_at").notNull(),archived:integer("archived",{mode:"boolean"}).notNull().default(false)});
export const collectionRuns=sqliteTable('geo_collection_runs',{id:text('id').primaryKey(),source:text('source').notNull(),startedAt:text('started_at').notNull(),finishedAt:text('finished_at'),status:text('status').notNull(),payload:text('payload').notNull()});
