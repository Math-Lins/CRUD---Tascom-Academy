import { IsNotEmpty, IsString } from "class-validator";

export class createVehicleDto {
    @IsNotEmpty()
    @IsString()
    vehiclename: string;
}