import { ArrayMinSize, IsArray, IsDefined, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import { CreateOrderItemDto } from "./create-order-item.dto";

export class CreateOrderDto {

    @IsDefined()
    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({each:true})
    @Type(()=>CreateOrderItemDto)
    items: CreateOrderItemDto[]
    
}
