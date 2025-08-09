import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize'
import { createCarModelDto } from './dtos/create-carmodel.dto';
import { Carmodel } from './car-model.entity';

// @Injectable()
// export class CarModelService {
//     carro (carModel: object){
//         return {
//             message: 'Encontrado com sucesso',
//             data: carModel
//         };
//     }

//     Info (){
//         return {
//             message: 'Criado com sucesso',
//             data: [
//                 {
//                     name: 'Fusca',
//                     preco: '10000',
//                     ano: '2020',
//                 },
//                 {
//                     name: 'Celta',
//                     preco: '20000',
//                     ano: '2020',
//                 },
//             ],
//         };
//     }
// }

@Injectable()
export class CarModelService {
    constructor(
        @InjectModel(Carmodel)
        private carModel: typeof Carmodel,
    ) { }

    async create(carModelDto: createCarModelDto){ 
        this.validateName(carModelDto.name);

        const createdCarModel = await this.carModel.create(carModelDto as any);

        return createdCarModel;
    }
    validateName(name: any) {
        throw new Error('Method not implemented.');
    }
    
    async findAll() {
        return await this.carModel.findAll();
    }


}