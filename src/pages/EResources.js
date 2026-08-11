import React from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";

import SubjectCard from "../components/SubjectCard";
import resourcesData from "../data/resourcesData";

import "../css/EResources.css";

function EResources() {
    return (
        <div className="eresources-container">
            {/* Header and Navigation */}
            <Header />
            {/* E-Resources Content */}
            <div className="eresources-body">
                {/* Page Heading */}
                <div className="eresources-title">
                    <h1>E - Resources</h1>
               </div>

                {/* Subject Cards */}
                <div className="subjects-container">
                    {resourcesData.map((subject) => (
                        <SubjectCard
                            key={subject.id}
                            subject={subject}
                        />
                    ))}
                </div>
            </div>
            {/* Footer */}
            <Footer />
        </div>
    );
}


export default EResources;
