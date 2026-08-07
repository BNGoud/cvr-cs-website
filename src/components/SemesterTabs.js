import React from "react";
import "../css/EResources.css";

function SemesterTabs({ semesters, activeSemester, setActiveSemester }) {
    return (
        <div className="semester-section">

        <h2 className="semester-title">
            Select Semester
        </h2>

        <div className="semester-buttons">

            {semesters.map((semester) => (

            <button
                key={semester}
                className={
                activeSemester === semester
                    ? "semester-btn active-semester"
                    : "semester-btn"
                }
                onClick={() => setActiveSemester(semester)}
            >
                {semester}
            </button>

            ))}

        </div>

        </div>
    );
}

export default SemesterTabs;