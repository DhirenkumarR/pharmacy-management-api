import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";
import Sale from "./Sale";
import Stock from "./Stock";

interface SaleItemAttributes {
    sale_item_id: number;
    sale_id: number;
    stock_id: number;
    quantity: number;
    price: number; // per unit selling price at the time of sale
    subtotal: number; // quantity * price
}

type SaleItemCreationAttributes = Optional<
    SaleItemAttributes,
    "sale_item_id" | "subtotal"
>;

class SaleItem
    extends Model<SaleItemAttributes, SaleItemCreationAttributes>
    implements SaleItemAttributes
{
    public sale_item_id!: number;
    public sale_id!: number;
    public stock_id!: number;
    public quantity!: number;
    public price!: number;
    public subtotal!: number;
}

SaleItem.init(
    {
        sale_item_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        sale_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Sale,
                key: "sale_id",
            },
        },
        stock_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Stock,
                key: "stock_id",
            },
        },
        quantity: { type: DataTypes.INTEGER, allowNull: false },
        price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
        subtotal: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            defaultValue: 0,
        },
    },
    {
        sequelize,
        tableName: "sale_items",
        timestamps: false,
        hooks: {
            // auto-calc subtotal before saving
            beforeSave: (item: SaleItem) => {
                item.subtotal = Number(item.price) * item.quantity;
            }
        },
    }
);

export default SaleItem;
