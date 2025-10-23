import express from "express";
import cors from "cors";
import algorithmRoutes from "./routes/algorithmRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/algorithm", algorithmRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));
