import { Model, Column, DataType, Default, PrimaryKey, Table, ForeignKey, BelongsTo } from "sequelize-typescript";
import { Brand } from "src/Modules/brand/brand/brand.entity";


@Table({
    tableName: 'car-model',
    timestamps: true
})
export class Carmodel extends Model<Carmodel> {
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    public carmodel_id: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })

    carmodelname: string

   
    @ForeignKey(() => Brand)
    @Column({
        type: DataType.UUID,
        allowNull: false
    })
    
    brand_id: string
    
    @BelongsTo(()=> Brand)
    brand: Brand

}