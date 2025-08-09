import { AllowNull, Model, AutoIncrement, Column, DataType, Default, PrimaryKey, Table } from "sequelize-typescript";
import { createUserDto } from "./dtos/create-user.dto";


@Table({
    tableName: 'user',
    timestamps: true
})
export class User extends Model<User, createUserDto> {
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    public user_id: string;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        autoIncrement: true,
    })
    number: number

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })

    username: string

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })

    password: string

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })

    email: string

    @Default(true)
    @Column({
        type: DataType.STRING,
    })
    
    active: boolean

}