import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface CustomerAttributes {
    customer_id: number;
    name: string;
    contact_no?: string;
    email?: string;
    address?: string;
    date_of_birth?: Date;
}

type CustomerCreationAttributes = Optional<CustomerAttributes, "customer_id">;

class Customer extends Model<CustomerAttributes, CustomerCreationAttributes> implements CustomerAttributes {
    public customer_id!: number;
    public name!: string;
    public contact_no?: string | undefined;
    public email?: string | undefined;
    public address?: string | undefined;
    public date_of_birth?: Date | undefined;
}

Customer.init(
    {
        customer_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        contact_no: {
            type: DataTypes.STRING
        },
        email: {
            type: DataTypes.STRING
        },
        address: {
            type: DataTypes.STRING
        },
        date_of_birth: {
            type: DataTypes.DATE
        }
    },
    {
        sequelize,
        tableName: "customers",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

export default Customer;