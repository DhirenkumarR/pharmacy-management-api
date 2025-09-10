import { DataTypes, DATE, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface StaffAttributes {
    staff_id: number;
    name: string;
    role: "pharmacist" | "assistant" | "cashier" | "admin";
    contact_no?: string;
    email?: string;
    password_hash: string; // for login
    hired_date?: Date;
}

type StaffCreationAttributes = Optional<StaffAttributes, "staff_id" | "hired_date">;

class Staff extends Model<StaffAttributes, StaffCreationAttributes> implements StaffAttributes {
    public staff_id!: number;
    public name!: string;
    public role!: "pharmacist" | "assistant" | "cashier" | "admin";
    public contact_no?: string | undefined;
    public email?: string | undefined;
    public password_hash!: string;
    public hired_date?: Date | undefined;
}

Staff.init(
    {
        staff_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        role: {
            type: DataTypes.ENUM("pharmacist", "assistant", "cashier", "admin"),
            allowNull: false
        },
        contact_no: {
            type: DataTypes.STRING
        },
        email: {
            type: DataTypes.STRING,
            unique: true
        },
        password_hash: {
            type: DataTypes.STRING,
            allowNull: false
        },
        hired_date: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        }
    },
    {
        sequelize,
        tableName: "staff",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
)

export default Staff;