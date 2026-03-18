import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Product]) // <-- esto hace que ProductRepository esté disponible
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
