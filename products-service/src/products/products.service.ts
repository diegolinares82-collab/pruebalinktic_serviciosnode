import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {

  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>
  ){}

  async create(createProductDto: CreateProductDto):Promise<Product> {
    const product = this.repo.create(createProductDto);
    return await this.repo.save(product)
  }

  async findAll():Promise<Product[]> {
    return await this.repo.find()
  }

  async findOne(id: number):Promise<Product> {
    const product: Product | null = await this.repo.findOneBy({id})
    if(!product) throw new NotFoundException(`Producto con id ${id} no encontrado`);
    return product
  }

 async update(id: number, updateProductDto: UpdateProductDto):Promise<Product> {
    const productoActualizar = await this.findOne(id);
    Object.assign(productoActualizar, updateProductDto)
    return await this.repo.save(productoActualizar)
  }


}
