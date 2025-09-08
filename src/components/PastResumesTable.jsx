import React, { useEffect, useState } from "react";
import axios from "axios";
import ResumeDetails from "./ResumeDetails";
import '../index.css'

const backendUrl = import.meta.env.VITE_BACKEND_URL;


const PastResumesTable = () => {
    const [resumes, setResumes] = useState([]);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        const fetchResumes = async () => {
            try {
                const res = await axios.get(`${backendUrl}/api/resumes`);
                setResumes(res.data);
            } catch (err) {
                console.error("Error fetching resumes", err);
            }
        };
        fetchResumes();
    }, []);

    const fetchDetails = async (id) => {
        try {
            const res = await axios.get(`${backendUrl}/api/resumes/${id}`);
            setSelected(res.data);
        } catch (err) {
            console.error("Error fetching resume details", err);
        }
    };

    return (
        <div className="p-4 border rounded shadow-md">
            <h2 className="text-lg font-semibold mb-2">Past Resumes</h2>
            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-900">
                        <th className="border px-2">ID</th>
                        <th className="border px-2">File Name</th>
                        <th className="border px-2">Uploaded At</th>
                        <th className="border px-2">Name</th>
                        <th className="border px-2">Email</th>
                        <th className="border px-2">Rating</th>
                        <th className="border px-2">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {resumes.map((r) => (
                        <tr key={r.id}>
                            <td className="border px-2">{r.id}</td>
                            <td className="border px-2">{r.file_name}</td>
                            <td className="border px-2">{new Date(r.uploaded_at).toLocaleString()}</td>
                            <td className="border px-2">{r.name}</td>
                            <td className="border px-2">{r.email}</td>
                            <td className="border px-2">{r.resume_rating}</td>
                            <td className="border px-2">
                                <button
                                    className="bg-green-500 text-white px-2 py-1 rounded"
                                    onClick={() => fetchDetails(r.id)}
                                >
                                    Details
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {selected && (
                <div className="mt-4">
                    <ResumeDetails data={selected} />
                </div>
            )}
        </div>
    );
};

export default PastResumesTable;
