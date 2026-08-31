import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from "typeorm";
import { Insumo } from "./Insumo";
import { User } from "./User";

export enum TipoMovimiento {
  ENTRADA = "entrada",
  SALIDA = "salida",
}

export enum OrigenMovimiento {
  VENTA = "venta",
  COMPRA = "compra",
  AJUSTE = "ajuste",
}

@Entity("movimientos_inventario")
export class MovimientoInventario {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Insumo, (insumo) => insumo.movimientos)
  @JoinColumn({ name: "insumo_id" })
  insumo!: Insumo;

  @ManyToOne(() => User, (user) => user.movimientos)
  @JoinColumn({ name: "usuario_id" })
  usuario!: User;

  @Column({
    type: "enum",
    enum: TipoMovimiento,
  })
  tipo!: TipoMovimiento;

  @Column({
    type: "enum",
    enum: OrigenMovimiento,
  })
  origen!: OrigenMovimiento;

  @Column("decimal", { precision: 10, scale: 3 })
  cantidad!: number;

  @CreateDateColumn()
  creado_en!: Date;
}