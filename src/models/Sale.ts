import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";
import Customer from "./Customer";
import Staff from "./Staff";

interface SaleAttributes {
    sale_id: number;
    customer_id: number;
    staff_id: number;
    total_amount: number;
    sale_date: Date;
}

type SaleCreationAttributes = Optional<SaleAttributes, "sale_id" | "sale_date">

class Sale extends Model<SaleAttributes, SaleCreationAttributes> implements SaleAttributes {
    public sale_id!: number;
    public customer_id!: number;
    public staff_id!: number;
    public total_amount!: number;
    public sale_date!: Date;
}

Sale.init(
    {
        sale_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        customer_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Customer,
                key: "customer_id"
            }
        },
        staff_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Staff,
                key: "staff_id"
            }
        },
        total_amount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        sale_date: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        }
    },
    {
        sequelize,
        tableName: "sales",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
)

export default Sale;