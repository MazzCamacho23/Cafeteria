import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from "typeorm";
import { Product } from "./Product";

@Entity("categorias")
export class Category {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ unique: true })
  nombre!: string;

  @OneToMany(() => Product, (product) => product.categoria)
  productos!: Product[];
}