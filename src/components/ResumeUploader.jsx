import React, { useState } from "react";
import axios from "axios";
import ResumeDetails from "./ResumeDetails";
import '../index.css'


const backendUrl = import.meta.env.VITE_BACKEND_URL;


const ResumeUploader = () => {
    const [file, setFile] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) {
            setError("Please select a PDF file");
            return;
        }
        setError("");
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("resume", file);

            const res = await axios.post(`${backendUrl}/api/resumes/upload`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setAnalysis(res.data);
        } catch (err) {
            setError("Upload failed. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4 border rounded shadow-md">
            <h2 className="text-lg font-semibold mb-2">Upload Resume</h2>
            <input type="file" accept="application/pdf" className="border-2 border-gray-300 rounded-md p-2" onChange={handleFileChange} />
            <button
                className="bg-blue-500 text-white px-4 py-2 ml-2 rounded hover:bg-blue-600"
                onClick={handleUpload}
                disabled={loading}
            >
                {loading ? "Analyzing..." : "Upload"}
            </button>
            {error && <p className="text-red-500 mt-2">{error}</p>}

            {analysis && (
                <div className="mt-4">
                    <ResumeDetails data={analysis} />
                </div>
            )}
        </div>
    );
};

export default ResumeUploader;
