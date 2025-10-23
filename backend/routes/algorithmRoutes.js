// routes/algorithmRoutes.js
import express from "express";
import { runCode } from "../controllers/runner.js";
import { analyzeResults } from "../controllers/analyzer.js";

const router = express.Router();

// ✅ Run the user code to collect runtimes
router.post("/run", runCode);

// ✅ Analyze those runtimes to estimate complexity
router.post("/analyze", analyzeResults);

export default router;








/*
// backend/routes/algorithmRoutes.js
import express from "express";
import { runCode } from "../controllers/runner.js";
import { analyzeResults } from "../controllers/analyzer.js";

const router = express.Router();

// Run code and get runtimes
router.post("/run", runCode);

// Analyze runtimes and estimate complexity
router.post("/analyze", analyzeResults);

export default router;
*/


/*
// backend/routes/algorithmRoutes.js
import express from "express";
import { runAnalysis } from "../controllers/runner.js";
import { analyzeCode } from "../controllers/analyzer.js";

const router = express.Router();

// Run code and get runtimes
router.post("/run", runAnalysis);

// Analyze runtimes and estimate complexity
router.post("/analyze", analyzeCode);

export default router;


import express from "express";
import { runUserCode } from "../controllers/runner.js";

const router = express.Router();

// POST /api/algorithm/run
router.post("/run", runUserCode);

export default router;

import express from "express";
import { runAnalysis } from "../controllers/runner.js";

const router = express.Router();

router.post("/analyze", runAnalysis);

export default router;
*/