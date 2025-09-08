import React, { useState } from "react";
import ResumeUploader from "./ResumeUploader";
import PastResumesTable from "./PastResumesTable";
import '../index.css'
const Resume = () => {
    const [tab, setTab] = useState("upload");

    return (
        <div className="max-w-4xl mx-auto mt-6">
            <h1 className="text-2xl font-bold text-center mb-4">Resume Analyzer</h1>

            <div className="flex justify-center space-x-4 mb-4">
                <button
                    className={`px-4 py-2 rounded ${tab === "upload" ? "bg-blue-600 text-white" : "bg-gray-900"}`}
                    onClick={() => setTab("upload")}
                >
                    Resume Analysis
                </button>
                <button
                    className={`px-4 py-2 rounded ${tab === "history" ? "bg-blue-600 text-white" : "bg-gray-900"}`}
                    onClick={() => setTab("history")}
                >
                    Historical Viewer
                </button>
            </div>

            {tab === "upload" ? <ResumeUploader /> : <PastResumesTable />}
        </div>
    );
};

export default Resume;
