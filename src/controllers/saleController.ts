import { Request, Response } from "express";
import { sequelize } from "../config/database";
import Sale from "../models/Sale";
import SaleItem from "../models/SaleItem";
import Stock from "../models/Stock";

export const createSale = async (req: Request, res: Response) => {
    const t = await sequelize.transaction();

    try {
        const { customer_id, staff_id, items } = req.body;
        // items = [{ stock_id, quentity, price }]

        if (!items || items.length === 0) {
            return res.status(400).json({ message: "No sale item provided" });
        }

        // 1️⃣ Create sale first (total_amount = 0 for now)
        const sale = await Sale.create(
            {
                customer_id,
                staff_id,
                total_amount: 0,
            },
            { transaction: t }
        );

        let totalAmount = 0;

        // 2️⃣ Loop through items
        for (const item of items) {
            const stock = await Stock.findByPk(item.stock_id, {
                transaction: t,
            });

            if (!stock) {
                throw new Error(
                    `Stock not found for stock_id: ${item.stock_id}`
                );
            }

            if (stock.quantity < item.quantity) {
                throw new Error(
                    `Not enough stock for stock_id: ${item.stock_id}. Available: ${stock.quantity}`
                );
            }

            const subtotal = Number(item.price) * item.quantity;
            totalAmount += subtotal;

            // Create sale item
            await SaleItem.create(
                {
                    sale_id: sale.sale_id,
                    stock_id: item.stock_id,
                    quantity: item.quantity,
                    price: item.price,
                    subtotal,
                },
                { transaction: t }
            );

            // Deduct stock
            stock.quantity = stock.quantity - item.quantity;
            await stock.save({ transaction: t });
        }

        // 3️⃣ Update total amount in sale
        sale.total_amount = totalAmount;
        await sale.save({ transaction: t });

        // ✅ Commit transaction
        await t.commit();

        res.status(201).json({ message: "Sale created successfully", sale });
    } catch (error: any) {
        // ❌ Rollback transaction if anything fails
        await t.rollback();
        res.status(500).json({ message: error.message });
    }
};
