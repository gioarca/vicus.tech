import React from "react";
import {
  Globe,
  ShoppingCart,
  MessageSquare,
  MapPin,
  TrendingUp,
  Award,
  ChevronRight,
} from "lucide-react";

const ProjectCard = ({ project, onClick }) => {
  const getTypeIcon = (type) => {
    switch (type) {
      case "website":
        return <Globe className="w-5 h-5" />;
      case "ecommerce":
        return <ShoppingCart className="w-5 h-5" />;
      case "communication":
        return <MessageSquare className="w-5 h-5" />;
      default:
        return <Globe className="w-5 h-5" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "active":
        return "Attivo";
      case "in-progress":
        return "In Corso";
      case "planning":
        return "Pianificazione";
      default:
        return status;
    }
  };

  return (
    <div className="project-card" onClick={onClick}>
      <div className="project-card-body">
        <div className="project-header">
          <div className="project-info">
            <div className="project-icon">{getTypeIcon(project.type)}</div>
            <div>
              <h3 className="project-title">{project.title}</h3>
              <div className="project-location">
                <MapPin className="w-4 h-4" />
                {project.location}
              </div>
            </div>
          </div>
          <span className={`project-status status-${project.status}`}>
            {getStatusText(project.status)}
          </span>
        </div>

        <p className="project-description">{project.description}</p>

        <div className="project-skills">
          {project.skills.map((skill, idx) => (
            <span key={idx} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>

        <div className="project-progress">
          <div className="progress-header">
            <span className="progress-label">Progresso</span>
            <span className="progress-value">{project.progress}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>

        <div className="project-footer">
          <div className="project-members">
            <div className="members-avatars">
              {[...Array(Math.min(project.members, 4))].map((_, idx) => (
                <div key={idx} className="member-avatar">
                  {String.fromCharCode(65 + idx)}
                </div>
              ))}
            </div>
            <span className="members-count">{project.members} membri</span>
          </div>
          <div className="project-impact">
            <TrendingUp className="w-4 h-4" />
            {project.impact}
          </div>
        </div>
      </div>

      <div className="project-card-actions">
        <button className="action-btn">
          <Award className="w-4 h-4" />
          Contribuisci
        </button>
        <button className="action-btn-primary">
          Dettagli
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
