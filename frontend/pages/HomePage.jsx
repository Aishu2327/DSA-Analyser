import React, { useState } from "react";
import Header from "../components/Header";
import UploadForm from "../components/UploadForm";
import Loader from "../components/Loader";
import RuntimeChart from "../components/RuntimeChart";
import ResultTable from "../components/ResultTable";
import ParticlesBackground from "../components/ParticlesBackground";

export default function HomePage() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [datasetType, setDatasetType] = useState("array");
  const [inputSizes, setInputSizes] = useState([100, 500, 1000, 5000]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);

  const handleRunAnalysis = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const simulated = inputSizes.map((n) => ({
        inputSize: n,
        executionTime: Math.round(
          (n * Math.log2(n || 1)) / 50 + Math.random() * 10
        ),
      }));
      setResults(simulated);
    } catch (err) {
      setError("Error analyzing code");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setCode("");
    setResults([]);
    setError(null);
  };

  return (
    <div className="relative min-h-screen bg-black text-gray-100 flex flex-col">
      {/* Particle background layer */}
      <div className="absolute inset-0 -z-10">
        <ParticlesBackground />
      </div>

      <Header />

      {/* MAIN CONTAINER */}
      <div className="flex flex-col md:flex-row flex-grow overflow-hidden h-[calc(100vh-4rem)]">
        {/* LEFT PANEL */}
        <div className="w-full md:w-1/2 bg-gray-900/70 border-b md:border-b-0 md:border-r border-gray-800 p-6 overflow-auto">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-4 text-center">
            Analyze Your Algorithm
          </h2>

          <UploadForm
            code={code}
            setCode={setCode}
            language={language}
            setLanguage={setLanguage}
            datasetType={datasetType}
            setDatasetType={setDatasetType}
            inputSizes={inputSizes}
            setInputSizes={setInputSizes}
          />

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={handleRunAnalysis}
              disabled={isLoading}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:opacity-90 transition disabled:opacity-60 font-semibold"
            >
              {isLoading ? "Running..." : "Run Analysis"}
            </button>

            <button
              onClick={handleReset}
              className="px-4 py-3 rounded-xl border border-gray-700 hover:bg-gray-800/60"
            >
              Reset
            </button>
          </div>

          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
        </div>

        {/* RIGHT PANEL */}
        <div className="w-full md:w-1/2 bg-gray-900/70 p-6 overflow-auto">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-4 text-center">
            Runtime Results
          </h2>

          {results.length ? (
            <>
              <div className="mb-6 h-[320px]">
                <RuntimeChart results={results} />
              </div>
              <ResultTable results={results} />
            </>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400 italic">
              No results yet — run analysis to view runtime graph.
            </div>
          )}
        </div>
      </div>

      {/* LOADER OVERLAY */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <Loader message="Running analysis..." />
        </div>
      )}
    </div>
  );
}













/*
import React, { useState } from "react";
import Header from "../components/Header";
import UploadForm from "../components/UploadForm";
import Loader from "../components/Loader";
import RuntimeChart from "../components/RuntimeChart";
import ResultTable from "../components/ResultTable";
import ParticlesBackground from "../components/ParticlesBackground";

export default function HomePage() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [datasetType, setDatasetType] = useState("array");
  const [inputSizes, setInputSizes] = useState([100, 500, 1000, 5000]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);

  const handleRunAnalysis = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const simulated = inputSizes.map((n) => ({
        inputSize: n,
        executionTime: Math.round((n * Math.log2(n || 1)) / 50 + Math.random() * 10),
      }));
      setResults(simulated);
    } catch (err) {
      setError("Error analyzing code");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setCode("");
    setResults([]);
    setError(null);
  };

  return (
    <div className="relative min-h-screen bg-black text-gray-100 flex flex-col">
      <ParticlesBackground />
      <Header />

      {/* MAIN CONTAINER - strictly left-right layout }
      <div className="flex flex-row flex-grow overflow-hidden h-[calc(100vh-4rem)]">
        {/* LEFT PANEL }
        <div className="w-1/2 bg-gray-900/70 border-r border-gray-800 p-6 overflow-auto">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-4 text-center">
            Analyze Your Algorithm
          </h2>

          <UploadForm
            code={code}
            setCode={setCode}
            language={language}
            setLanguage={setLanguage}
            datasetType={datasetType}
            setDatasetType={setDatasetType}
            inputSizes={inputSizes}
            setInputSizes={setInputSizes}
          />

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={handleRunAnalysis}
              disabled={isLoading}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:opacity-90 transition disabled:opacity-60 font-semibold"
            >
              {isLoading ? "Running..." : "Run Analysis"}
            </button>

            <button
              onClick={handleReset}
              className="px-4 py-3 rounded-xl border border-gray-700 hover:bg-gray-800/60"
            >
              Reset
            </button>
          </div>

          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
        </div>

        {/* RIGHT PANEL }
        <div className="w-1/2 bg-gray-900/70 p-6 overflow-auto">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-4 text-center">
            Runtime Results
          </h2>

          {results.length ? (
            <>
              <div className="mb-6 h-[320px]">
                <RuntimeChart results={results} />
              </div>
              <ResultTable results={results} />
            </>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400 italic">
              No results yet — run analysis to view runtime graph.
            </div>
          )}
        </div>
      </div>

      {/* Loader overlay }
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <Loader message="Running analysis..." />
        </div>
      )}
    </div>
  );
}
*/