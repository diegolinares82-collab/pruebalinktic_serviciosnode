import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from './products/products.module';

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
}), ProductsModule],
 
})
export class AppModule {}
