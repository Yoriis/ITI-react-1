import React from "react";
import "./Stats.css";

const statsData = [
  { label: "Clients", value: "3K+" },
  { label: "Projects", value: "10K+" },
  { label: "Employee", value: "500+" },
  { label: "Years", value: "10+" },
];

function Stats() {
  return (
    <section className="stats">
      {statsData.map((stat, index) => (
        <div className="stat-box" key={index}>
          <h3>{stat.value}</h3>
          <p>{stat.label}</p>
        </div>
      ))}
    </section>
  );
}

export default Stats;