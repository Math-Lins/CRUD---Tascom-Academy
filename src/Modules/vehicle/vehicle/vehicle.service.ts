import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Vehicle } from './vehicle.entity';
import { createVehicleDto } from './dtos/create-vehicle.dto';


@Injectable()
export class VehicleService {
    constructor(
        @InjectModel(Vehicle)
        private vehicleModel: typeof Vehicle,
    ) { }

    async create(vehicleDto: createVehicleDto){ 
        this.validateName(vehicleDto.vehiclename);

        const createdVehicle = await this.vehicleModel.create(vehicleDto as any);

        return createdVehicle;
    }
    validateName(name: any) {
        throw new Error('Method not implemented.');
    }
    
        async findAll() {
            return await this.vehicleModel.findAll();
        }
    }