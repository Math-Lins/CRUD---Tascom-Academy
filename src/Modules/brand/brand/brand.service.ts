import { Injectable } from '@nestjs/common';
import { Brand } from './brand.entity';
import { InjectModel } from '@nestjs/sequelize';
import { createBrandDto } from './dtos/create-brand.dto';

@Injectable()
export class BrandService {
    constructor(
        @InjectModel(Brand)
        private brandModel: typeof Brand,
    ) { }

    async create(brandDto: createBrandDto){ 
        this.validateName(brandDto.brandname);

        const createdBrand = await this.brandModel.create(brandDto as any);

        return createdBrand;
    }
    validateName(name: any) {
        throw new Error('Method not implemented.');
    }
    
        async findAll() {
            return await this.brandModel.findAll();
        }
    }