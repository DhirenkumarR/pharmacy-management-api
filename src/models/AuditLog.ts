import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";
import Staff from "./Staff";

interface AuditLogAttributes {
    log_id: number;
    staff_id: number;
    action: string; // e.g., "CREATE_SALE", "DELETE_STOCK"
    table_name: string; // which table was affected
    record_id?: number; // optional: which record was changed
    timestamp: Date;
}

type AuditLogCreationAttributes = Optional<
    AuditLogAttributes,
    "log_id" | "timestamp"
>;

class AuditLog
    extends Model<AuditLogAttributes, AuditLogCreationAttributes>
    implements AuditLogAttributes
{
    public log_id!: number;
    public staff_id!: number;
    public action!: string;
    public table_name!: string;
    public record_id?: number;
    public timestamp!: Date;
}

AuditLog.init(
    {
        log_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        staff_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Staff,
                key: "staff_id"
            }
        },
        action: { type: DataTypes.STRING, allowNull: false },
        table_name: { type: DataTypes.STRING, allowNull: false },
        record_id: { type: DataTypes.INTEGER },
        timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    },
    {
        sequelize,
        tableName: "audit_logs",
        timestamps: false,
    }
);

export default AuditLog;