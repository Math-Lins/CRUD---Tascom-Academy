import { PartialType } from "@nestjs/mapped-types";
import {  createVehicleDto } from "./create-vehicle.dto";

export class UpdateVehicleDto extends PartialType(createVehicleDto) {
    vehicle_id: any;

}
