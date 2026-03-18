import {  BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,

    @InjectRepository(OrderItem)
    private readonly orderItemRepo: Repository<OrderItem>,

    private readonly httpService: HttpService,

    
  )
    {}
  async create(createOrderDto: CreateOrderDto):Promise<Order> {
    const items: OrderItem[] = [];

    let total:number = 0;
    for (const itemDto of createOrderDto.items) {
      let product;
      try{
        const productResponse = await firstValueFrom(
        this.httpService.get(`http://products-service:3001/products/${itemDto.productId}`), 
      );
      
      product = productResponse.data
      }
      catch(error:any){
            if (error.response?.status === 404) {
            throw new BadRequestException(`Producto ${itemDto.productId} no existe`);
          }
          console.error('Error al consumir producto:', error.message || error);
          // Si es otro error, lo relanzamos
          throw new InternalServerErrorException(
            `Error al consultar producto ${itemDto.productId}`,
          );
      }
     
     
      if(!product)  throw new BadRequestException(`Producto ${itemDto.productId} no existe`);

      if(itemDto.quantity > product.stock){
          throw new BadRequestException(
          `No hay suficiente stock para el producto ${itemDto.productId}. Disponible: ${product.stock}`,
        );
      }


      const orderItem = this.orderItemRepo.create({
        productId:itemDto.productId,
        quantity: itemDto.quantity,
        price: product.price.toString()
      })
      total += product.price * itemDto.quantity;
      
      try {
      await firstValueFrom(
        this.httpService.patch(`http://products-service:3001/products/${itemDto.productId}`, {
          stock: product.stock - itemDto.quantity,
        }),
      );
    } catch (error: any) {
      console.error('Error al actualizar stock:', error.message || error);
      throw new InternalServerErrorException(
        `Error al actualizar stock del producto ${itemDto.productId}`,
      );
    }

    items.push(orderItem);
    }

    const order = this.orderRepo.create({
    items,
    total: total.toString(),
  });

  return this.orderRepo.save(order);
 }

  async findAll():Promise<Order[]> {
    return await this.orderRepo.find()
  }

 async  findOne(id: number):Promise<Order> {
     const order = await this.orderRepo.findOne({ where: { id } });
    if (!order) throw new NotFoundException(`Orden con id ${id} no encontrada`);
    return order;
  }

}
