import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  CreateDateColumn,
} from "typeorm";
import { User } from "./User";
import { DetalleVenta } from "./DetalleVenta";

export enum MetodoPago {
  EFECTIVO = "efectivo",
  TRANSFERENCIA = "transferencia",
  TARJETA = "tarjeta",
}

export enum EstadoSync {
  PENDIENTE = "pendiente",
  SINCRONIZADO = "sincronizado",
}

@Entity("ventas")
export class Venta {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ unique: true })
  local_id!: string;

  @ManyToOne(() => User, (user) => user.ventas)
  @JoinColumn({ name: "usuario_id" })
  usuario!: User;

  @Column("int")
  total!: number;

  @Column({
    type: "enum",
    enum: MetodoPago,
  })
  metodo_pago!: MetodoPago;

  @Column({
    type: "enum",
    enum: EstadoSync,
    default: EstadoSync.PENDIENTE,
  })
  estado_sync!: EstadoSync;

  @CreateDateColumn()
  creado_en!: Date;

  @Column({ type: "timestamp", nullable: true })
  sincronizado_en!: Date | null;

  @OneToMany(() => DetalleVenta, (detalle) => detalle.venta, {
    cascade: true,
  })
  detalles!: DetalleVenta[];
}