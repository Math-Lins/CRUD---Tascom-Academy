import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import * as dotenv from "dotenv";
import { Brand } from "src/Modules/brand/brand/brand.entity";
import { Carmodel } from "src/Modules/carModel/car-model/car-model.entity";
import { User } from "src/Modules/user/user.entity";
import { Vehicle } from "src/Modules/vehicle/vehicle/vehicle.entity";

dotenv.config()
@Module({
  imports: [SequelizeModule.forRoot({
    dialect: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    models: [
        User,
        Brand,
        Carmodel,
        Vehicle  
    ],
    logging: true,
    autoLoadModels: true,    
  })],
  controllers: [],
  providers: [],
})
export class DatabaseModule {}
