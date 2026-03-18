import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Index } from 'typeorm';
import { Order } from './order.entity';

@Entity()
export class OrderItem{
  
  @PrimaryGeneratedColumn()
  id: number;

  @Column({nullable:false})
  quantity: number;

  @Column('decimal',{precision:10,scale:2})
  price: string;

  @ManyToOne(() => Order, order => order.items,{onDelete:'CASCADE',eager:false})
  order: Order;

  @Index()
  @Column({nullable:false})
  productId: number;
}