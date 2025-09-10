import { Request, Response } from "express";
import Medicine from "../models/Medicine";

export const getMedicines = async(req: Request, res: Response) => {
    try {
        const medicines = await Medicine.findAll();
 
        res.json(medicines);
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch medicines",
            errorStack: error
        })        
    }
}

export const addMedicines = async(req: Request, res: Response) => {
    try {
        const { name, generic_name, manufacturer, drug_type } = req.body;

        const medicine = await Medicine.create({
            name,
            generic_name,
            manufacturer,
            drug_type
        });

        res.json(medicine);
    } catch (error) {
        res.status(500).json({
            error: "Failed to create medicine",
            errorStack: error
        })
    }
}