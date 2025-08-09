import { Module } from '@nestjs/common';
import { UserModule } from './Modules/user/user.module';
import { CarModelModule } from './Modules/carModel/car-model/car-model.module';
import { DatabaseModule } from './database/database.module';


@Module({
  imports: [UserModule, CarModelModule, DatabaseModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
