import React, { useState } from "react";
import "../css/EResources.css";

function SubjectCard({ subject }) {

    const [expanded, setExpanded] = useState(false);

    const getIcon = (type) => {

        switch (type) {

            case "PDF":
                return "📄";

            case "PPT":
                return "📊";

            case "VIDEO":
                return "🎥";

            default:
                return "📁";

        }

    };

    return (

        <div className="subject-card">

            {/* Card Header */}
            <div
                className="subject-header"
                onClick={() => setExpanded(!expanded)}
            >
                <div className="subject-icon">

                    {subject.icon}

                </div>

                <div className="subject-details">

                    <h3>{subject.subjectName}</h3>

                    <p>{subject.subjectCode}</p>

                </div>

                <div className="expand-icon">

                    {expanded ? "▲" : "▼"}

                </div>

            </div>


            {/* Resource Count */}

            <div className="resource-count">

                {subject.resources.length} Resources Available

            </div>


            {/* Expand Resources */}

            {expanded && (

                <div className="resource-list">

                    {subject.resources.map((resource, index) => (

                        <div
                            className="resource-item"
                            key={index}
                        >

                            <div className="resource-info">

                                <span className="resource-icon">

                                    {getIcon(resource.type)}

                                </span>

                                <span className="resource-title">

                                    {resource.title}

                                </span>

                            </div>


                            <div className="resource-actions">

                                <a
                                    href={resource.viewLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="view-btn"
                                >
                                    View
                                </a>
                        {/*     <a
                                    href={resource.downloadLink}
                                    download={resource.type === "PDF"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="download-btn"
                                >
                                    Download
                                </a>*/}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default SubjectCard;