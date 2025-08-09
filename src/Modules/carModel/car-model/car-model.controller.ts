import { Body, Controller, Get, Post } from '@nestjs/common';
import { CarModelService } from './car-model.service';

@Controller('car-model')
export class CarModelController {
    constructor(private readonly carModelService: CarModelService) { }

        @Get()
        Info() {
            return this.carModelService.Info();
        }

        @Post('carro')
        carro(
            @Body()
            user: Object) {
            return this.carModelService.carro(user);
        }
}
