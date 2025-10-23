// controllers/analyzer.js
export const analyzeResults = (req, res) => {
  try {
    const results = req.body.results || [];

    if (!Array.isArray(results) || results.length < 2) {
      return res.status(400).json({ error: "Not enough data to analyze." });
    }

    // Extract numeric arrays
    const inputSizes = results.map(r => Number(r.inputSize));
    const times = results.map(r => Number(r.executionTimeMs || r.executionTime || r.time));

    // Common complexity functions
    const models = {
      "O(1)": n => 1,
      "O(log n)": n => Math.log(n),
      "O(n)": n => n,
      "O(n log n)": n => n * Math.log(n),
      "O(n²)": n => n * n,
      "O(n³)": n => n * n * n,
    };

    // Fit each model: compute correlation (R² style)
    const scores = {};
    for (let [name, fn] of Object.entries(models)) {
      const predicted = inputSizes.map(n => fn(n));
      const corr = correlation(predicted, times);
      scores[name] = corr;
    }

    // Pick best match (highest correlation)
    const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
    const estimated = best ? best[0] : "Unknown";

    res.json({ estimatedComplexity: estimated, scores });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Analysis failed" });
  }
};

// Simple Pearson correlation helper
function correlation(x, y) {
  const n = x.length;
  const meanX = x.reduce((a, b) => a + b, 0) / n;
  const meanY = y.reduce((a, b) => a + b, 0) / n;
  const num = x.reduce((sum, xi, i) => sum + (xi - meanX) * (y[i] - meanY), 0);
  const denX = Math.sqrt(x.reduce((sum, xi) => sum + Math.pow(xi - meanX, 2), 0));
  const denY = Math.sqrt(y.reduce((sum, yi) => sum + Math.pow(yi - meanY, 2), 0));
  return num / (denX * denY);
}



/*
// 🚀 Renamed analyzeResults → analyzeCode
export const analyzeCode = async (req, res) => {
  try {
    const { results } = req.body; // [{n, time}, ...]

    if (!results || results.length === 0) {
      return res.status(400).json({ error: "No results provided" });
    }

    const best = bestFit(results);
    res.json({ complexity: best.complexity, error: best.error });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Analysis failed" });
  }
};



/*
// controllers/analyzer.js

// Candidate complexities
const candidates = {
  "O(1)": n => 1,
  "O(log n)": n => Math.log(n),
  "O(n)": n => n,
  "O(n log n)": n => n * Math.log(n),
  "O(n^2)": n => n * n,
};

function bestFit(results) {
  const nValues = results.map(r => r.n);
  const times = results.map(r => r.time);

  let best = { complexity: "Unknown", error: Infinity };

  for (let [name, f] of Object.entries(candidates)) {
    const fValues = nValues.map(f);

    // Scale factor k = Σ(t*f) / Σ(f^2)
    const k =
      fValues.reduce((sum, fv, i) => sum + fv * times[i], 0) /
      fValues.reduce((sum, fv) => sum + fv * fv, 0);

    // Compute squared error
    const error = fValues.reduce(
      (sum, fv, i) => sum + Math.pow(times[i] - k * fv, 2),
      0
    );

    if (error < best.error) {
      best = { complexity: name, error: error.toFixed(4) };
    }
  }

  return best;
}

export const analyzeResults = async (req, res) => {
  try {
    const { results } = req.body; // [{n, time}, ...]

    if (!results || results.length === 0) {
      return res.status(400).json({ error: "No results provided" });
    }

    const best = bestFit(results);
    res.json({ complexity: best.complexity, error: best.error });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Analysis failed" });
  }
};
*/