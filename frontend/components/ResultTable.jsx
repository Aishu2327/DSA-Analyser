import React from "react";

export default function ResultTable({ results }) {
  const rows = (results || []).map((r) => ({
    inputSize: r.inputSize ?? r.n,
    executionTime: r.executionTime ?? r.time,
  }));

  if (!rows.length) return <p>No results available.</p>;

  return (
    <div className="overflow-x-auto my-6 rounded-xl border border-slate-200 bg-white">
      <table className="min-w-full text-left">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-2">Input Size (n)</th>
            <th className="px-4 py-2">Execution Time (ms)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t">
              <td className="px-4 py-2">{r.inputSize}</td>
              <td className="px-4 py-2">{r.executionTime}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}






/*
import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header.jsx';
import RuntimeChart from '../components/RuntimeChart';
import ResultTable from '../components/ResultTable.jsx';
import Card from '../components/Card.jsx';
import '../pages/ResultsPage.css';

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