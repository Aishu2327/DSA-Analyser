import React from "react";

export default function Loader({ text = "Loading..." }) {
  return (
    <div className="flex items-center gap-2 text-slate-500">
      <span className="inline-block h-2 w-2 rounded-full bg-slate-400 animate-pulse"></span>
      <span>{text}</span>
    </div>
  );
}
