import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";
import Customer from "./Customer";
import Staff from "./Staff";

interface PrescriptionAttributes {
    prescription_id: number;
    customer_id: number;
    staff_id: number; // who issued/verified
    notes?: string;
    prescription_date: Date;
}

type PrescriptionCreationAttributes = Optional<
    PrescriptionAttributes,
    "prescription_id" | "prescription_date"
>;

class Prescription
    extends Model<PrescriptionAttributes, PrescriptionCreationAttributes>
    implements PrescriptionAttributes
{
    public prescription_id!: number;
    public customer_id!: number;
    public staff_id!: number;
    public notes?: string;
    public prescription_date!: Date;
}

Prescription.init(
    {
        prescription_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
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
        notes: { type: DataTypes.TEXT },
        prescription_date: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        sequelize,
        tableName: "prescriptions",
        timestamps: false,
    }
);

export default Prescription;