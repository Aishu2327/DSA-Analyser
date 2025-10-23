import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function RuntimeChart({ results }) {
  const data = (results || [])
    .map((r) => ({
      inputSize: Number(r.inputSize ?? r.n),
      executionTime: Number(
        r.executionTime ?? r.executionTimeMs ?? r.time ?? r.runtime
      ),
    }))
    .filter(
      (d) => Number.isFinite(d.inputSize) && Number.isFinite(d.executionTime)
    );

  if (!data.length) return <p>No data available for chart.</p>;

  return (
    <div
      className="my-6 w-full rounded-xl border border-slate-200 bg-white p-3"
      style={{ height: "400px" }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
          <CartesianGrid strokeDasharray="4 4" />
          <XAxis dataKey="inputSize" stroke="#000" />
          <YAxis stroke="#000" />
          <Tooltip contentStyle={{ backgroundColor: "#fff" }} />
          <Line
            type="monotone"
            dataKey="executionTime"
            stroke="#3b82f6"
            strokeWidth={2}
            dot
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

