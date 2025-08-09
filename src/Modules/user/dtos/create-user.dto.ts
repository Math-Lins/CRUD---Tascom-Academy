import { IsBoolean, IsNotEmpty, IsOptional, IsString, IsEmail, IsStrongPassword } from "class-validator";

export class createUserDto {
    @IsNotEmpty()
    @IsString()
    username: string;

    @IsStrongPassword({
        minLength: 6,
        minLowercase: 1,
        minNumbers: 1,
        minSymbols: 1,
        minUppercase: 1,
   })
    @IsNotEmpty()
    @IsString()
    password: string;

    @IsNotEmpty()
    @IsString()
    @IsEmail()
    email: string;

    @IsBoolean()
    @IsOptional()
    active?: boolean;
}
