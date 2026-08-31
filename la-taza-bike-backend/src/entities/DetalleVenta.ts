import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Venta } from "./Venta";
import { Product } from "./Product";

@Entity("detalle_venta")
export class DetalleVenta {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Venta, (venta) => venta.detalles, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "venta_id" })
  venta!: Venta;

  @ManyToOne(() => Product, (product) => product.detallesVenta)
  @JoinColumn({ name: "producto_id" })
  producto!: Product;

  @Column("int")
  cantidad!: number;

  @Column("int")
  precio_unitario!: number;
}