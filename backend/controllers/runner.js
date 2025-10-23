// controllers/runner.js
import { runInSandbox } from "../utils/sandbox.js";
import { generateInputs } from "../utils/inputGenerator.js";

export const runCode = async (req, res) => {
  try {
    const { code, language, inputSizes = [10, 100, 500, 1000], datasetType = "array" } = req.body;

    if (!code || !language) {
      return res.status(400).json({ error: "Code and language are required" });
    }

    const results = [];

    for (let n of inputSizes) {
      const input = generateInputs(n, datasetType);
      const time = await runInSandbox(code, language, input);
      results.push({ inputSize: n, executionTimeMs: time }); // ✅ more descriptive keys
    }
    console.log("🧩 Final results:", results);
    res.json({ results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Execution failed" });
  }
};

export const runAnalysis = runCode;






/*
// controllers/runner.js
import { runInSandbox } from "../utils/sandbox.js";
import { generateInputs } from "../utils/inputGenerator.js";

export const runCode = async (req, res) => {
  try {
    const { code, language, inputSizes = [10, 100, 500, 1000], datasetType = "array" } = req.body;

    if (!code || !language) {
      return res.status(400).json({ error: "Code and language are required" });
    }

    const results = [];

    for (let n of inputSizes) {
      const input = generateInputs(n, datasetType);
      const time = await runInSandbox(code, language, input);
      results.push({ n, time });
    }

    res.json({ results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Execution failed" });
  }
};
*/













/*
export const runCode = async (req, res) => {
  try {
    const { code, inputSizes = [10, 100, 500, 1000], datasetType = "array" } = req.body;

    if (!code) {
      return res.status(400).json({ error: "No code provided" });
    }

    // Save uploaded code
    const filePath = saveUserCode(code);

    const results = [];

    for (let n of inputSizes) {
      const input = generateInputs(n, datasetType);  // use datasetType too
      const time = await measureTime(() =>
        runInSandbox(filePath, input)
      );
      results.push({ n, time });
    }

    res.json({ results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Execution failed" });
  }
};
*/

/*
// controllers/runner.js
import { runInSandbox } from "../utils/sandbox.js";
import { measureTime } from "../utils/timer.js";
import { generateInputs } from "../utils/inputGenerator.js";
import { saveUserCode } from "../utils/fileHandler.js";

export const runCode = async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ error: "No code provided" });
    }

    // Save uploaded code
    const filePath = saveUserCode(code);

    const inputSizes = [10, 100, 500, 1000];
    const results = [];

    for (let n of inputSizes) {
      const input = generateInputs(n);
      const time = await measureTime(() =>
        runInSandbox(filePath, input)
      );
      results.push({ n, time });
    }

    res.json({ results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Execution failed" });
  }
};
*/