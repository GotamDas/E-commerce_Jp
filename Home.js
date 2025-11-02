import React from "react";
import Sidebar from "../components/Sidebar";
import Banner from "../components/Banner";
import DealsSection  from "../components/DealsSection";
// import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div style={{
            display: "flex",
            minHeight: "100vh",
            background: "#f9f9f9" 
        }}>
            {/* --- left Sidebar --- */}
            <Sidebar />
            {/* --- Main Content --- */}
            <div
             style={{ 
                flex: 1, 
                padding: "2rem",
                overflowY: "auto",  
                }}
                >
                {/* Banner Section */}
                <Banner />
                {/* Deals Section */}
                <DealsSection />
            </div>
        </div>
    );
}