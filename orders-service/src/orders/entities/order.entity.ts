import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { OrderItem } from "./order-item.entity";

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id:number;

    @CreateDateColumn()
    createdAt:Date;

    @Column('decimal',{ precision: 10, scale: 2, default: 0 })
    total:string;

    @OneToMany(()=>OrderItem, item => item.order, {cascade:true, eager:true})
    items : OrderItem[]
    

}
