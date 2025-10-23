import React from "react";
import Button from "./Button.jsx";
import Tooltip from "./Tooltip.jsx";
import Select from "./Select.jsx";
import "./UploadForm.css";

const UploadForm = ({
  code,
  setCode,
  language,
  setLanguage,
  datasetType,
  setDatasetType,
  inputSizes,
  setInputSizes,
  onRunAnalysis,
  isLoading,
}) => {
  const handleInputChange = (e) => {
    const sizes = e.target.value
      .split(",")
      .map((s) => parseInt(s.trim()))
      .filter((n) => !isNaN(n));
    setInputSizes(sizes);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onRunAnalysis();
  };

  return (
    <form onSubmit={handleSubmit} className="upload-form">
      {/* Language Selector */}
      <label className="form-label">
        <span>Programming Language</span>
        <Select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          options={[
            { value: "cpp", label: "C++" },
            { value: "python", label: "Python" },
            { value: "java", label: "Java" },
            { value: "javascript", label: "JavaScript" },
            { value: "c", label: "C" },
          ]}
        />
      </label>

      {/* Dataset Type Selector */}
      <label className="form-label">
        <span>Dataset Type</span>
        <Select
          value={datasetType}
          onChange={(e) => setDatasetType(e.target.value)}
          options={[
            // Array Variants
            { value: "array", label: "Array" },
            { value: "sortedArray", label: "Sorted Array" },
            { value: "nearlySortedArray", label: "Nearly Sorted Array" },

            // Matrix
            { value: "matrix", label: "Matrix" },

            // String Variants
            { value: "string", label: "String" },
            { value: "palindromeString", label: "Palindrome String" },

            // Number
            { value: "number", label: "Number" },

            // Linked Structures
            { value: "linkedList", label: "Linked List" },
            { value: "binaryTree", label: "Binary Tree" },
            { value: "minHeap", label: "Min Heap" },

            // Graphs
            { value: "graph", label: "Graph" },
            { value: "weightedGraph", label: "Weighted Graph" },

            // Hashmap
            { value: "hashmap", label: "Hashmap" },

            // Stack / Queue
            { value: "stack", label: "Stack" },
            { value: "queue", label: "Queue" },
          ]}
        />
      </label>

      {/* Input Sizes */}
      <label className="form-label">
        <span>Input Sizes</span>
        <input
          type="text"
          className="select-like"
          value={inputSizes.join(", ")}
          onChange={handleInputChange}
          placeholder="e.g. 10, 100, 1000"
        />
      </label>

      {/* Code Editor */}
      <label className="form-label">
        <span>Your Code</span>
        <textarea
          className="code-editor"
          rows={20}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="// Write your code here..."
        />
      </label>

      {/* Run Button */}
      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Analyzing..." : "Run Analysis"}
      </Button>
    </form>
  );
};

export default UploadForm;






/*
import React from "react";
import Button from "./Button.jsx";
import Select from "./Select.jsx";
import Tooltip from "./Tooltip.jsx";
import "./UploadForm.css";

const UploadForm = ({
  code,
  setCode,
  language,
  setLanguage,
  datasetType,
  setDatasetType,
  inputSizes,
  setInputSizes,
  onRunAnalysis,
  isLoading,
}) => {
  const handleInputChange = (e) => {
    const sizes = e.target.value
      .split(",")
      .map((s) => parseInt(s.trim()))
      .filter((n) => !isNaN(n));
    setInputSizes(sizes);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onRunAnalysis();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 bg-white p-6 rounded-2xl shadow"
    >
      {// Language Selector}
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Programming Language</span>
        <Select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="c">C</option>
          <option value="java">Java</option>
        </Select>
      </label>

      {// Dataset Type Selector }
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Dataset Type</span>
        <Select
          value={datasetType}
          onChange={(e) => setDatasetType(e.target.value)}
        >
          <option value="array">Array</option>
          <option value="string">String</option>
          <option value="number">Number</option>
        </Select>
      </label>

      {// Input Sizes }
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Input Sizes (comma separated)</span>
        <input
          type="text"
          className="border rounded p-2"
          value={inputSizes.join(", ")}
          onChange={handleInputChange}
        />
      </label>

      {// Code Editor }
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Your Code</span>
        <textarea
          className="border rounded p-2 font-mono"
          rows={10}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="// Write your code here..."
        />
      </label>

      {// Run Button }
      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Running..." : "Run Analysis"}
      </Button>
    </form>
  );
};

export default UploadForm;


import React from 'react';
import Button from './Button.jsx';
import Select from './Select.jsx';
import Tooltip from './Tooltip.jsx';
import './UploadForm.css';

const UploadForm = ({
    code,
    setCode,
    language,
    setLanguage,
    datasetType,
    setDatasetType,
    inputSizes,
    setInputSizes,
    onRunAnalysis,
    isLoading
}) => {
    const handleInputChange = (e) => {
        const sizes = e.target.value.split(',').map(size => Number(size.trim())).filter(size => !isNaN(size));
        setInputSizes(sizes);
    };

    return (
        <div className="upload-form-content">
            <div className="form-field">
                <label className="label">Paste Your Code</label>
                <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Example: export function mergeSort(arr) { ... }"
                    rows="15"
                    className="code-input"
                />
            </div>

            <div className="form-group">
                <div className="form-field">
                    <label className="label">Language</label>
                    <Select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        options={[{ label: 'JavaScript (Node)', value: 'javascript' }]}
                    />
                </div>
                <div className="form-field">
                    <label className="label">
                        Dataset Type
                        <Tooltip text="The type of input data to generate for your algorithm." />
                    </label>
                    <Select
                        value={datasetType}
                        onChange={(e) => setDatasetType(e.target.value)}
                        options={[{ label: 'Array (Sorting)', value: 'array-sorting' }]}
                    />
                </div>
            </div>

            <div className="form-field">
                <label className="label">
                    Input Sizes
                    <Tooltip text="Comma-separated list of array sizes. Example: 100, 500, 1000" />
                </label>
                <input
                    type="text"
                    value={inputSizes.join(', ')}
                    onChange={handleInputChange}
                    className="input-field"
                />
            </div>

            <Button
                onClick={onRunAnalysis}
                disabled={isLoading || !code.trim()}
                className="run-button"
            >
                {isLoading ? 'Analyzing...' : 'Run Analysis'}
            </Button>
        </div>
    );
};

export default UploadForm;
*/