import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";
import Medicine from "./Medicine";
import Supplier from "./Supplier";

interface StockAttributes {
    stock_id: number;
    medicine_id: number;
    supplier_id: number;
    batch_no: string;
    expiry_date: Date;
    quantity: number;
    purchase_price: number;
    selling_price: number;
}

type StockCreationAttributes = Optional<StockAttributes, "stock_id">;

class Stock
    extends Model<StockAttributes, StockCreationAttributes>
    implements StockAttributes
{
    public stock_id!: number;
    public medicine_id!: number;
    public supplier_id!: number;
    public batch_no!: string;
    public expiry_date!: Date;
    public quantity!: number;
    public purchase_price!: number;
    public selling_price!: number;
}

Stock.init(
    {
        stock_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        medicine_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Medicine,
                key: "medicine_id"
            }
        },
        supplier_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Supplier,
                key: "supplier_id"
            }
        },
        batch_no: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        expiry_date: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        purchase_price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        selling_price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        }
    },
    {
        sequelize,
        tableName: "stock",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at",
    }
);

export default Stock;
