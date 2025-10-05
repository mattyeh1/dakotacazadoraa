import { pgTable, serial, varchar, text, numeric, timestamp, integer } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const productos = pgTable('productos', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 255 }).notNull(),
  descripcion: text('descripcion').notNull(),
  precio: numeric('precio', { precision: 10, scale: 2 }).notNull(),
  imagenPrincipal: text('imagen_principal').notNull(),
  imagenesSecundarias: text('imagenes_secundarias').array(),
  categoria: varchar('categoria', { length: 100 }),
  stock: integer('stock').notNull().default(0),
  destacado: integer('destacado').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Producto = typeof productos.$inferSelect;
export type InsertProducto = typeof productos.$inferInsert;
