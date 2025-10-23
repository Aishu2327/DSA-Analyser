export function toChartPoints(results) {
  if (!Array.isArray(results)) return [];
  return results
    .filter(r => typeof r.inputSize === "number" && typeof r.executionTimeMs === "number")
    .map(r => ({ inputSize: r.inputSize, executionTimeMs: r.executionTimeMs }))
    .sort((a, b) => a.inputSize - b.inputSize);
}
