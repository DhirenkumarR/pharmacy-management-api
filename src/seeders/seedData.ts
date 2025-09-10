import bcrypt from "bcrypt";
import { sequelize } from "../config/database";
import Customer from "../models/Customer";
import Staff from "../models/Staff";
import Medicine from "../models/Medicine";
import Stock from "../models/Stock";
import Supplier from "../models/Supplier";

export const seedData = async () => {
    try {
        // Clear existing test data (optional)
        await sequelize.sync({ force: true });

        console.log("🧹 Database cleared. Seeding test data...");

        // Customers
        const customer1 = await Customer.create({
            name: "John Doe",
            contact_no: "1234567890",
        });
        const customer2 = await Customer.create({
            name: "Jane Smith",
            contact_no: "9876543210",
        });

        // Staff
        const staff1 = await Staff.create({
            name: "Alice Pharmacist",
            role: "pharmacist",
            password_hash: await bcrypt.hash("password123", 10),
        });
        const staff2 = await Staff.create({
            name: "Bob Cashier",
            role: "cashier",
            password_hash: await bcrypt.hash("password123", 10),
        });

        // Suppliers
        const supplier1 = await Supplier.create({
            name: "Cipla Distributors",
            contact_no: "1112223334",
            address: "Mumbai, India",
        });

        const supplier2 = await Supplier.create({
            name: "Sun Pharma Wholesale",
            contact_no: "9998887776",
            address: "Ahmedabad, India",
        });

        // Medicines
        const med1 = await Medicine.create({
            name: "Paracetamol",
            manufacturer: "Cipla",
            generic_name: "Acetaminophen",
            drug_type: "tablet",
        });
        const med2 = await Medicine.create({
            name: "Amoxicillin",
            manufacturer: "Sun Pharma",
            generic_name: "Amoxicillin Trihydrate",
            drug_type: "tablet",
        });

        // Stock
        await Stock.create({
            medicine_id: med1.medicine_id,
            supplier_id: supplier1.supplier_id, 
            batch_no: "BATCH001",
            expiry_date: new Date("2026-12-31"),
            quantity: 100,
            purchase_price: 3.0,
            selling_price: 5.0,
        });

        await Stock.create({
            medicine_id: med2.medicine_id,
            supplier_id: supplier2.supplier_id,
            batch_no: "BATCH002",
            expiry_date: new Date("2025-12-31"),
            quantity: 100,
            purchase_price: 7.0,
            selling_price: 10.0,
        });

        console.log("✅ Seed data inserted successfully");
    } catch (error) {
        console.error("❌ Error while seeding data:", error);
    }
};

seedData().then(()=>{
    console.log("Done Seeding..");
}).catch((err) => {
    console.log("Error seeding : ",err);
})