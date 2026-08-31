import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { Category } from "./Category";
import { ProductInsumo } from "./ProductInsumo";
import { DetalleVenta } from "./DetalleVenta";

@Entity("productos")
export class Product {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  nombre!: string;

  @Column("int")
  precio!: number;

  @Column({ default: true })
  activo!: boolean;

  @ManyToOne(() => Category, (category) => category.productos)
  @JoinColumn({ name: "categoria_id" })
  categoria!: Category;

  @OneToMany(() => ProductInsumo, (productInsumo) => productInsumo.producto)
  insumos!: ProductInsumo[];

  @OneToMany(() => DetalleVenta, (detalle) => detalle.producto)
  detallesVenta!: DetalleVenta[];
}