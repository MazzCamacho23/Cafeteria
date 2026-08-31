import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Product } from "./Product";
import { Insumo } from "./Insumo";

@Entity("producto_insumo")
export class ProductInsumo {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Product, (product) => product.insumos, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "producto_id" })
  producto!: Product;

  @ManyToOne(() => Insumo, (insumo) => insumo.productos, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "insumo_id" })
  insumo!: Insumo;

  @Column("decimal", { precision: 10, scale: 3 })
  cantidad_requerida!: number;
}