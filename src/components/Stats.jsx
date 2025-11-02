import React from "react";

const StatsCard = ({ stat }) => {
  const Icon = stat.icon;

  return (
    <div className="stats-card">
      <div className="stats-card-header">
        <div className="stats-icon">
          <Icon className="w-5 h-5" />
        </div>
        <span className="stats-trend">{stat.trend}</span>
      </div>
      <div className="stats-value">{stat.value}</div>
      <div className="stats-label">{stat.label}</div>
    </div>
  );
};

export default StatsCard;
