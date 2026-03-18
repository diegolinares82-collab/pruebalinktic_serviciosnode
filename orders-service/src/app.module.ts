import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersModule } from './orders/orders.module';

@Module({
  
  imports: [TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'postgres',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'ecommerce',
  autoLoadEntities: true,
  synchronize: true, // solo dev
}),
  OrdersModule,
],
  
})
export class AppModule {}
