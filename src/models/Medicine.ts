import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface MedicineAttributes {
    medicine_id: number;
    name: string;
    generic_name?: string;
    manufacturer?: string;
    drug_type: "tablet" | "capsule" | "syrup" | "injection" | "other";
}

type MedicineCreationAttributes = Optional<MedicineAttributes, "medicine_id">

class Medicine extends Model<MedicineAttributes, MedicineCreationAttributes> implements MedicineAttributes {
    public medicine_id!: number;
    public name!: string;
    public generic_name!: string;
    public manufacturer!: string;
    public drug_type!: "tablet" | "capsule" | "syrup" | "injection" | "other";
}

Medicine.init(
    {
        medicine_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        generic_name: {
            type: DataTypes.STRING
        },
        manufacturer: {
            type: DataTypes.STRING
        },
        drug_type: {
            type: DataTypes.ENUM("tablet", "capsule", "syrup", "injection", "other"),
            allowNull: false
        }
    },
    {
        sequelize,
        tableName: "medicines",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

export default Medicine;