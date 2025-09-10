import express from "express";
import { connectDB, sequelize } from "./config/database";
import medicineRoutes from "./routes/medicineRoutes";

// Import ALL models + associations
import "./models"; 

const app = express();
app.use(express.json())

//Routes
app.use("/api/medicines", medicineRoutes);

const PORT = process.env.PORT || 4000;

(async()=>{
    await connectDB();
    await sequelize.sync({ alter: true }) // auto create tables.., (use migrations in prod..)
    app.listen(PORT, ()=>{
        console.log(`🚀 Server running at http://localhost:${PORT}`);
    })
})();