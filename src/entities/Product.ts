import "reflect-metadata";
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column("varchar")
  nome!: string;

  @Column("int")
  quantidade!: number;

  @Column("float")
  price!: number;
}
