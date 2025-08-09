import { PartialType } from "@nestjs/mapped-types";
import { createBrandDto } from "./create-brand.dto";

export class UpdateBrandDto extends PartialType(createBrandDto) {
    brand_id: any;

}
