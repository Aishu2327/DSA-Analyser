import axios from "axios";

// ✅ Use Vite env variable in dev/prod, fallback to localhost
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/algorithm",
  headers: { "Content-Type": "application/json" },
});

/**
 * Run user code with given language + input sizes
 * @param {Object} payload { code, language, datasetType, inputSizes: number[] }
 * @returns {Promise} -> { results: [{ inputSize, executionTimeMs }...] }
 */
export const runCode = async (payload) => {
  const { data } = await API.post("/run", payload);
  return data;
};

/**
 * Analyze runtime results to estimate complexity
 * @param {Object} payload { results: [{ inputSize, executionTimeMs }...] }
 * @returns {Promise} -> { estimatedComplexity: "O(n log n)" }
 */
export const analyzeResults = async (payload) => {
  const { data } = await API.post("/analyze", payload);
  return data;
};

export default API;



/*
import axios from "axios";

// Configure your backend URL here.
// In dev, you can set Vite env: VITE_API_BASE_URL=http://localhost:5000
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
  headers: { "Content-Type": "application/json" },
});

export async function analyzeCode(payload) {
  // payload = { code, language, datasetType, inputSizes: number[] }
  const { data } = await api.post("/api/analyze", payload);
  // Expected: { algorithm, estimatedComplexity, results: [{ inputSize, executionTimeMs }, ...] }
  return data;
}

export default api;
*/