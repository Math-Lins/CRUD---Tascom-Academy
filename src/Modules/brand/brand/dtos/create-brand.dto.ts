import { IsNotEmpty, IsString } from "class-validator";

export class createBrandDto {
    @IsNotEmpty()
    @IsString() 
    brandname: string;
}
