import { IsNotEmpty, IsString } from "class-validator";

export class createCarModelDto {
    name(name: any) {
        throw new Error('Method not implemented.');
    }
    @IsNotEmpty()
    @IsString()
    carmodelname: string;
}