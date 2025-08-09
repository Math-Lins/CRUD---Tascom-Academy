import { PartialType } from "@nestjs/mapped-types";
import { createCarModelDto } from "./create-carmodel.dto";

export class UpdateCarModelDto extends PartialType(createCarModelDto) {
    carmodel_id: any;
    
}