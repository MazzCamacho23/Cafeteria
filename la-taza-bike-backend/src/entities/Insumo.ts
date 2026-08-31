import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from "typeorm";
import { ProductInsumo } from "./ProductInsumo";
import { MovimientoInventario } from "./MovimientoInventario";

@Entity("insumos")
export class Insumo {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  nombre!: string;

  @Column()
  unidad_medida!: string;

  @Column("decimal", { precision: 10, scale: 3, default: 0 })
  stock_actual!: number;

  @Column("decimal", { precision: 10, scale: 3, default: 0 })
  stock_minimo!: number;

  @OneToMany(() => ProductInsumo, (productInsumo) => productInsumo.insumo)
  productos!: ProductInsumo[];

  @OneToMany(() => MovimientoInventario, (movimiento) => movimiento.insumo)
  movimientos!: MovimientoInventario[];
}