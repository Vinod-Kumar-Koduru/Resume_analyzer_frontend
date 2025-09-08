import React from "react";

const ResumeDetails = ({ data }) => {
  if (!data) return null;

  return (
    <div className="p-4 border rounded shadow-md mt-4 bg-gray-50">
      <h3 className="text-xl font-bold mb-2">Resume Analysis</h3>

      <p><strong>Name:</strong> {data.name || "N/A"}</p>
      <p><strong>Email:</strong> {data.email || "N/A"}</p>
      <p><strong>Phone:</strong> {data.phone || "N/A"}</p>
      <p><strong>LinkedIn:</strong> {data.linkedin_url || "N/A"}</p>
      <p><strong>Portfolio:</strong> {data.portfolio_url || "N/A"}</p>
      <p><strong>Summary:</strong> {data.summary || "N/A"}</p>

      <h4 className="mt-2 font-semibold">Work Experience</h4>
      <ul className="list-disc ml-6">
        {data.work_experience?.map((exp, idx) => (
          <li key={idx}>
            <strong>{exp.role}</strong> at {exp.company} ({exp.duration})  
            <ul className="list-disc ml-6 text-sm">
              {exp.description?.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <h4 className="mt-2 font-semibold">Education</h4>
      <ul className="list-disc ml-6">
        {data.education?.map((edu, idx) => (
          <li key={idx}>
            {edu.degree} - {edu.institution} ({edu.graduation_year})
          </li>
        ))}
      </ul>

      <p><strong>Technical Skills:</strong> {data.technical_skills?.join(", ")}</p>
      <p><strong>Soft Skills:</strong> {data.soft_skills?.join(", ")}</p>

      <h4 className="mt-2 font-semibold">Projects</h4>
      <pre>{JSON.stringify(data.projects, null, 2)}</pre>

      <h4 className="mt-2 font-semibold">Certifications</h4>
      <pre>{JSON.stringify(data.certifications, null, 2)}</pre>

      <p><strong>Resume Rating:</strong> {data.resume_rating || "N/A"}/10</p>
      <p><strong>Improvement Areas:</strong> {data.improvement_areas || "N/A"}</p>
      <p><strong>Upskill Suggestions:</strong> {data.upskill_suggestions?.join(", ")}</p>
    </div>
  );
};

export default ResumeDetails;
