import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";
import Prescription from "./Prescription";
import Medicine from "./Medicine";

interface PrescriptionItemAttributes {
    prescription_item_id: number;
    prescription_id: number;
    medicine_id: number;
    dosage: string; // e.g., "1 tablet twice daily"
    duration: string; // e.g., "5 days"
    quantity: number;
}

type PrescriptionItemCreationAttributes = Optional<
    PrescriptionItemAttributes,
    "prescription_item_id"
>;

class PrescriptionItem
    extends Model<
        PrescriptionItemAttributes,
        PrescriptionItemCreationAttributes
    >
    implements PrescriptionItemAttributes
{
    public prescription_item_id!: number;
    public prescription_id!: number;
    public medicine_id!: number;
    public dosage!: string;
    public duration!: string;
    public quantity!: number;
}

PrescriptionItem.init(
    {
        prescription_item_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        prescription_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Prescription,
                key: "prescription_id"
            }
        },
        medicine_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Medicine,
                key: "medicine_id"
            }
        },
        dosage: { type: DataTypes.STRING, allowNull: false },
        duration: { type: DataTypes.STRING, allowNull: false },
        quantity: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
        sequelize,
        tableName: "prescription_items",
        timestamps: false,
    }
);

export default PrescriptionItem;