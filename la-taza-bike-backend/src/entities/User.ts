import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from "typeorm";
import { Venta } from "./Venta";
import { MovimientoInventario } from "./MovimientoInventario";

export enum UserRole {
  DUENO = "dueno",
  EMPLEADO = "empleado",
}

@Entity("usuarios")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  nombre!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password_hash!: string;

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.EMPLEADO,
  })
  rol!: UserRole;

  @CreateDateColumn()
  creado_en!: Date;

  @OneToMany(() => Venta, (venta) => venta.usuario)
  ventas!: Venta[];

  @OneToMany(() => MovimientoInventario, (movimiento) => movimiento.usuario)
  movimientos!: MovimientoInventario[];
}