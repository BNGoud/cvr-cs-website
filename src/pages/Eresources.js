import React, { useState } from "react";
import Header from '../components/Header'; // Adjust the path as needed
import Footer from '../components/Footer';

import SubjectCard from "../components/SubjectCard";
import resourcesData from "../data/resourcesData";
import "../css/EResources.css";

function EResources() {

    const [search, setSearch] = useState("");
    // Filter subjects
    const filteredSubjects = resourcesData.filter((subject) => {
        return (
            subject.subjectName.toLowerCase().includes(search.toLowerCase()) ||
            subject.subjectCode.toLowerCase().includes(search.toLowerCase())
        );
    });
    return (
        <div className="eresources-container">
            {/* Header */}
            <Header />
        <div className="eresources-body">
            <div className="page-header">
                <h1>E - Resources</h1>
            </div>

            {/* Search Box */}
            {/* <div className="search-section">
                <input
                    type="text"
                    className="search-box"
                    placeholder="🔍 Search Subject..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div> */}
            {/* Subject Cards */}
            <div className="subjects-container">
                {
                    filteredSubjects.length > 0 ?
                        filteredSubjects.map((subject) => (
                            <SubjectCard
                                key={subject.id}
                                subject={subject}
                            />
                        ))
                        :
                        (
                            <div className="no-record">
                                <h2>No Subject Found</h2>
                            </div>
                        )
                }
            </div>
            </div>
        <Footer />
        </div>

    );

}

export default EResources;