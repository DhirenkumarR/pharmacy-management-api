import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface SupplierAttributes {
    supplier_id: number;
    name: string;
    contact_no?: string;
    email?: string;
    address?: string;
}

type SupplierCreationAttributes = Optional<SupplierAttributes, "supplier_id">;

class Supplier extends Model<SupplierAttributes, SupplierCreationAttributes> implements SupplierAttributes {
    public supplier_id!: number;
    public name!: string;
    public contact_no?: string | undefined;
    public email?: string | undefined;
    public address?: string | undefined;
}

Supplier.init(
    {
        supplier_id: {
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
        }
    },
    {
        sequelize,
        tableName: "suppliers",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

export default Supplier;