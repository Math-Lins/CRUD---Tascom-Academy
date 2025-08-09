import {  Model, Column, DataType, Default, PrimaryKey, Table, ForeignKey, BelongsTo } from "sequelize-typescript";
import { Brand } from "src/Modules/brand/brand/brand.entity";
import { Carmodel } from "src/Modules/carModel/car-model/car-model.entity";
import { User } from "src/Modules/user/user.entity";


@Table({
    tableName: 'vehicle',
    timestamps: true
})
export class Vehicle extends Model<Vehicle> {
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    public vehicle_id: string;

    
    @Column({
        type: DataType.STRING,
        allowNull: false,
    })

    vehiclename: string


    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false
    })

    user_id: string

    @BelongsTo(()=> User)
    user: User


@ForeignKey(() => Brand)
    @Column({
        type: DataType.UUID,
        allowNull: false
    })
    
    brand_id: string
    
    @BelongsTo(()=> Brand)
    brand: Brand  

@ForeignKey(() => Carmodel)
    @Column({
        type: DataType.UUID,
        allowNull: false
    })
    
    carmodel_id: string
    
    @BelongsTo(()=> Carmodel)
    carmodel: Carmodel

}