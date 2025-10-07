import { pgTable, serial, varchar, text, numeric, timestamp, integer } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const usuarios = pgTable('usuarios', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  rol: varchar('rol', { length: 20 }).notNull().default('usuario'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const ordenes = pgTable('ordenes', {
  id: serial('id').primaryKey(),
  usuarioId: integer('usuario_id').references(() => usuarios.id, { onDelete: 'cascade' }).notNull(),
  total: numeric('total', { precision: 10, scale: 2 }).notNull(),
  estado: varchar('estado', { length: 50 }).notNull().default('pendiente'),
  mercadopagoId: varchar('mercadopago_id', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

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

export const itemsOrden = pgTable('items_orden', {
  id: serial('id').primaryKey(),
  ordenId: integer('orden_id').references(() => ordenes.id, { onDelete: 'cascade' }).notNull(),
  productoId: integer('producto_id').references(() => productos.id, { onDelete: 'cascade' }).notNull(),
  cantidad: integer('cantidad').notNull(),
  precioUnitario: numeric('precio_unitario', { precision: 10, scale: 2 }).notNull(),
  subtotal: numeric('subtotal', { precision: 10, scale: 2 }).notNull(),
});

export const imagenes = pgTable('imagenes', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 255 }).notNull(),
  url: text('url').notNull(),
  usuarioId: integer('usuario_id').references(() => usuarios.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const usuariosRelations = relations(usuarios, ({ many }) => ({
  ordenes: many(ordenes),
}));

export const ordenesRelations = relations(ordenes, ({ one, many }) => ({
  usuario: one(usuarios, {
    fields: [ordenes.usuarioId],
    references: [usuarios.id],
  }),
  items: many(itemsOrden),
}));

export const itemsOrdenRelations = relations(itemsOrden, ({ one }) => ({
  orden: one(ordenes, {
    fields: [itemsOrden.ordenId],
    references: [ordenes.id],
  }),
  producto: one(productos, {
    fields: [itemsOrden.productoId],
    references: [productos.id],
  }),
}));

export type Usuario = typeof usuarios.$inferSelect;
export type InsertUsuario = typeof usuarios.$inferInsert;
export type Orden = typeof ordenes.$inferSelect;
export type InsertOrden = typeof ordenes.$inferInsert;
export type Producto = typeof productos.$inferSelect;
export type InsertProducto = typeof productos.$inferInsert;
export type ItemOrden = typeof itemsOrden.$inferSelect;
export type InsertItemOrden = typeof itemsOrden.$inferInsert;
export type Imagen = typeof imagenes.$inferSelect;
export type InsertImagen = typeof imagenes.$inferInsert;
