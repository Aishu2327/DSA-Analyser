// src/pages/ResultsPage.jsx
import React, { useMemo, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import RuntimeChart from "../components/RuntimeChart";
import ResultTable from "../components/ResultTable";

export default function ResultsPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  // Extract data
  const raw = state?.results ?? JSON.parse(localStorage.getItem("results") || "[]");
  const language = state?.language ?? localStorage.getItem("language") ?? "cpp";
  const datasetType = state?.datasetType ?? localStorage.getItem("datasetType") ?? "array";

  const results = useMemo(() => {
    const arr = Array.isArray(raw) ? raw : raw?.results ?? [];
    return (arr || [])
      .map((r) => ({
        inputSize: Number(r.inputSize ?? r.n),
        executionTime: Number(
          r.executionTimeMs ?? r.executionTime ?? r.time ?? r.runtime
        ),
      }))
      .filter(
        (d) => Number.isFinite(d.inputSize) && Number.isFinite(d.executionTime)
      );
  }, [raw]);

  const [complexity, setComplexity] = useState("Analyzing...");
  const [scoreData, setScoreData] = useState(null);

  useEffect(() => {
    if (results.length) {
      localStorage.setItem("results", JSON.stringify(results));
      localStorage.setItem("language", language);
      localStorage.setItem("datasetType", datasetType);
    }
  }, [results, language, datasetType]);

  useEffect(() => {
    async function fetchAnalysis() {
      try {
        if (results.length) {
          const res = await fetch("http://localhost:5000/api/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ results }),
          });
          const data = await res.json();
          setComplexity(data.estimatedComplexity || "Unknown");
          setScoreData(data.scores || {});
        } else setComplexity("No data");
      } catch {
        setComplexity("Error");
      }
    }
    fetchAnalysis();
  }, [results]);

  // ✅ --- Layout Update: Left (Info + Table) | Right (Chart + Model Scores)
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Header />

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold">Results</h1>
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700"
        >
          Reset
        </button>
      </div>

      <p className="mb-6 text-gray-700">
        <strong>Language:</strong> {language} &nbsp;|&nbsp;
        <strong>Dataset:</strong> {datasetType} &nbsp;|&nbsp;
        <strong>Estimated Complexity:</strong>{" "}
        <span className="text-blue-600">{complexity}</span>
      </p>

      {/* Two-column split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT SIDE */}
        <div className="space-y-4">
          <ResultTable results={results} />
          {scoreData && (
            <div className="bg-slate-800 text-white rounded-lg p-4">
              <h2 className="text-lg font-semibold mb-2">Model Fit Scores:</h2>
              <ul>
                {Object.entries(scoreData).map(([model, score]) => (
                  <li key={model}>
                    {model}:{" "}
                    <span className="text-green-400">
                      {score.toFixed(3)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div>
          <RuntimeChart results={results} />
        </div>
      </div>
    </div>
  );
}
















/*
// src/pages/ResultsPage.jsx
import React, { useMemo, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import RuntimeChart from "../components/RuntimeChart";
import ResultTable from "../components/ResultTable";

export default function ResultsPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  // Pull results, language, datasetType from navigation state or localStorage
  const raw = state?.results ?? JSON.parse(localStorage.getItem("results") || "[]");
  const language = state?.language ?? localStorage.getItem("language") ?? "cpp";
  const datasetType = state?.datasetType ?? localStorage.getItem("datasetType") ?? "array";

  // Normalize results
  const results = useMemo(() => {
    const arr = Array.isArray(raw) ? raw : raw?.results ?? [];
    const normalized = (arr || [])
      .map((r) => ({
        inputSize: Number(r.inputSize ?? r.n),
        executionTime:
          Number(r.executionTimeMs ?? r.executionTime ?? r.time ?? r.runtime),
      }))
      .filter(
        (d) => Number.isFinite(d.inputSize) && Number.isFinite(d.executionTime)
      );
    console.log("📊 Normalized results:", normalized);
    return normalized;
  }, [raw]);

  // Save for refresh recovery
  useEffect(() => {
    if (results.length) {
      localStorage.setItem("results", JSON.stringify(results));
      localStorage.setItem("language", language);
      localStorage.setItem("datasetType", datasetType);
    }
  }, [results, language, datasetType]);

  // ✅ Step 3 — Request backend complexity analysis
  const [complexity, setComplexity] = useState("Analyzing...");
  const [scoreData, setScoreData] = useState(null);

  useEffect(() => {
    async function fetchAnalysis() {
      try {
        if (results.length) {
          const res = await fetch("http://localhost:5000/api/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ results }),
          });
          const data = await res.json();
          console.log("🧠 Analysis result:", data);
          setComplexity(data.estimatedComplexity || "Unknown");
          setScoreData(data.scores || {});
        } else {
          setComplexity("No data");
        }
      } catch (err) {
        console.error("❌ Analysis failed:", err);
        setComplexity("Error");
      }
    }
    fetchAnalysis();
  }, [results]);

  return (
    <div className="p-6">
      <Header />

      <div className="flex items-center justify-between mt-4 mb-6">
        <h1 className="text-4xl font-semibold">Results</h1>
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700"
        >
          Reset
        </button>
      </div>

      <p className="mb-4">
        <strong>Language:</strong> {language} &nbsp;|&nbsp;
        <strong>Dataset:</strong> {datasetType} &nbsp;|&nbsp;
        <strong>Estimated Complexity:</strong>{" "}
        <span className="text-blue-500">{complexity}</span>
      </p>

      <RuntimeChart results={results} />
      <ResultTable results={results} />

      {scoreData && (
        <div className="mt-6 bg-slate-800 text-white rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-2">Model Fit Scores:</h2>
          <ul>
            {Object.entries(scoreData).map(([model, score]) => (
              <li key={model}>
                {model}: <span className="text-green-400">{score.toFixed(3)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
*/













/*import React, { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import RuntimeChart from "../components/RuntimeChart";
import ResultTable from "../components/ResultTable";

export default function ResultsPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  // Pull from router state or localStorage fallback
  const raw =
    state?.results ?? JSON.parse(localStorage.getItem("results") || "[]");
  const language =
    state?.language ?? localStorage.getItem("language") ?? "cpp";
  const datasetType =
    state?.datasetType ?? localStorage.getItem("datasetType") ?? "array";

  // ✅ Normalize results into consistent format
  const results = useMemo(() => {
    const arr = Array.isArray(raw) ? raw : raw?.results ?? [];
    return (arr || [])
      .map((r) => ({
        inputSize: Number(r.inputSize ?? r.n),
        executionTime: Number(
          r.executionTime ?? r.executionTimeMs ?? r.time ?? r.runtime
        ),
      }))
      .filter(
        (d) => Number.isFinite(d.inputSize) && Number.isFinite(d.executionTime)
      );
  }, [raw]);

  // Debug output (optional)
  console.log("🧩 Normalized results:", results);

  // ✅ Persist for refresh resilience
  if (results.length) {
    localStorage.setItem("results", JSON.stringify(results));
    localStorage.setItem("language", language);
    localStorage.setItem("datasetType", datasetType);
  }

  return (
    <div className="p-6">
      <Header />

      <div className="flex items-center justify-between mt-4 mb-6">
        <h1 className="text-4xl font-semibold">Results</h1>
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700"
        >
          Reset
        </button>
      </div>

      <p className="mb-4">
        <strong>Language:</strong> {language} &nbsp;|&nbsp;
        <strong>Dataset:</strong> {datasetType}
      </p>

      { ✅ Chart and Table now display properly }
      <RuntimeChart results={results} />
      <ResultTable results={results} />
    </div>
  );
}
*/










/*import React from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/Header";
import RuntimeChart from "../components/RuntimeChart";
import ResultTable from "../components/ResultTable";

const ResultsPage = () => {
  const location = useLocation();
  const { results = [], language, datasetType, inputSizes } = location.state || {};

  // 🔹 Normalize results for consistent keys
  const normalizedData = results.map(r => ({
    inputSize: r.inputSize || r.n,
    executionTimeMs: r.executionTimeMs || r.time,
  }));

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold text-indigo-400 mb-4">
        Predicted Complexity: O(N log N)
      </h1>

      <p><strong>Language:</strong> {language}</p>
      <p><strong>Dataset Type:</strong> {datasetType}</p>
      <p><strong>Input Sizes:</strong> {inputSizes?.join(", ")}</p>

      <div className="mt-6 space-y-6">
        <div className="p-4 bg-white text-black rounded-xl">
          <h2 className="text-lg font-semibold mb-2">Runtime Chart</h2>
          <RuntimeChart data={normalizedData} />
        </div>

        <div className="p-4 bg-white text-black rounded-xl">
          <h2 className="text-lg font-semibold mb-2">Results Table</h2>
          <ResultTable data={normalizedData} />
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;





/*
import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import ResultTable from '../components/ResultTable';
import RuntimeChart from '../components/RuntimeChart';
import Card from '../components/Card.jsx';
import './ResultsPage.css';

const ResultsPage = () => {
    const location = useLocation();
    const { results: apiResponse, language, datasetType, inputSizes } = location.state || {};

    // Unwrap results safely
    const results = apiResponse?.results || [];

    if (!results.length) {
        return (
            <div className="results-container">
                <Header />
                <p>No analysis results found. Please go back to the home page and run an analysis.</p>
            </div>
        );
    }

    const formattedData = results.map(r => ({
        inputSize: r.n,
        executionTimeMs: r.time,
    }));

    const predictedComplexity = 'O(N log N)';

    return (
        <div className="results-container">
            <Header />

            <div className="analysis-meta">
                <h2 className="predicted-complexity">
                    Predicted Complexity: {predictedComplexity}
                </h2>
                <p><strong>Language:</strong> {language}</p>
                <p><strong>Dataset Type:</strong> {datasetType}</p>
                <p><strong>Input Sizes:</strong> {inputSizes?.join(', ')}</p>
            </div>

            <div className="results-grid">
                <Card title="Runtime Chart">
                    <RuntimeChart data={formattedData} />
                </Card>
                <Card title="Results Table">
                    <ResultTable data={formattedData} />
                </Card>
            </div>
        </div>
    );
};

export default ResultsPage;













/*import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import ResultTable from '../components/ResultTable';
import RuntimeChart from '../components/RuntimeChart';
import Card from '../components/Card.jsx';
import './ResultsPage.css';

const ResultsPage = () => {
    const location = useLocation();
    const { results, language, datasetType, inputSizes } = location.state || {};

    if (!results) {
        return (
            <div className="results-container">
                <Header />
                <p>No analysis results found. Please go back to the home page and run an analysis.</p>
            </div>
        );
    }

    // ✅ Map backend results { n, time } → { inputSize, executionTimeMs }
    const formattedData = results.map(r => ({
        inputSize: r.n,
        executionTimeMs: r.time,
    }));

    const predictedComplexity = 'O(N log N)'; // Placeholder for prediction logic

    return (
        <div className="results-container">
            <Header />

            {/* Show metadata }
            <div className="analysis-meta">
                <h2 className="predicted-complexity">
                    Predicted Complexity: {predictedComplexity}
                </h2>
                <p><strong>Language:</strong> {language}</p>
                <p><strong>Dataset Type:</strong> {datasetType}</p>
                <p><strong>Input Sizes:</strong> {inputSizes?.join(', ')}</p>
            </div>

            <div className="results-grid">
                <Card title="Runtime Chart">
                    <RuntimeChart data={formattedData} />
                </Card>
                <Card title="Results Table">
                    <ResultTable data={formattedData} />
                </Card>
            </div>
        </div>
    );
};

export default ResultsPage;
*/


























/*
import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import ResultTable from '../components/ResultTable';
import RuntimeChart from '../components/RuntimeChart';
import Card from '../components/Card.jsx';
import './ResultsPage.css';

const ResultsPage = () => {
    const location = useLocation();
    const { results, language, datasetType, inputSizes } = location.state || {};

    if (!results) {
        return (
            <div className="results-container">
                <Header />
                <p>No analysis results found. Please go back to the home page and run an analysis.</p>
            </div>
        );
    }

    const formattedData = results; // This would use utils/formatResults.js
    const predictedComplexity = 'O(N log N)'; // Placeholder for prediction logic

    return (
        <div className="results-container">
            <Header />

         //   { Show metadata }
            <div className="analysis-meta">
                <h2 className="predicted-complexity">
                    Predicted Complexity: {predictedComplexity}
                </h2>
                <p><strong>Language:</strong> {language}</p>
                <p><strong>Dataset Type:</strong> {datasetType}</p>
                <p><strong>Input Sizes:</strong> {inputSizes?.join(', ')}</p>
            </div>

            <div className="results-grid">
                <Card title="Runtime Chart">
                    <RuntimeChart data={formattedData} />
                </Card>
                <Card title="Results Table">
                    <ResultTable data={formattedData} />
                </Card>
            </div>
        </div>
    );
};

export default ResultsPage;







/*
import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import ResultTable from '../components/ResultTable';
import RuntimeChart from '../components/RuntimeChart';
import Card from '../components/Card.jsx';
import './ResultsPage.css';

const ResultsPage = () => {
    const location = useLocation();
    const { results } = location.state || {};

    if (!results) {
        return (
            <div className="results-container">
                <Header />
                <p>No analysis results found. Please go back to the home page and run an analysis.</p>
            </div>
        );
    }

    const formattedData = results; // This would use utils/formatResults.js
    const predictedComplexity = 'O(N log N)'; // Placeholder for prediction logic

    return (
        <div className="results-container">
            <Header />
            <h2 className="predicted-complexity">Predicted Complexity: {predictedComplexity}</h2>
            <div className="results-grid">
                <Card title="Runtime Chart">
                    <RuntimeChart data={formattedData} />
                </Card>
                <Card title="Results Table">
                    <ResultTable data={formattedData} />
                </Card>
            </div>
        </div>
    );
};

export default ResultsPage;
*/