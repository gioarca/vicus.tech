import React, { useState } from "react";
import {
  Users,
  Globe,
  ShoppingCart,
  MessageSquare,
  Plus,
  TrendingUp,
  MapPin,
  Calendar,
  Award,
  ChevronRight,
  BrainCircuit,
} from "lucide-react";
import Footer from "./components/Footer";

const App = () => {
  const [activeTab, setActiveTab] = useState("projects");
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Sito Web Turistico - Borgo di Civita",
      location: "Civita di Bagnoregio",
      type: "website",
      status: "in-progress",
      members: 8,
      progress: 65,
      description:
        "Creazione di un portale turistico interattivo per aumentare la visibilità del borgo",
      skills: ["React", "Node.js", "Design"],
      impact: "+120% visitatori previsti",
    },
    {
      id: 2,
      title: "E-commerce Prodotti Locali - Alberobello",
      location: "Alberobello",
      type: "ecommerce",
      status: "planning",
      members: 5,
      progress: 25,
      description:
        "Piattaforma e-commerce per artigiani locali e prodotti tipici",
      skills: ["Shopify", "Marketing", "Fotografia"],
      impact: "+15 artigiani coinvolti",
    },
    {
      id: 3,
      title: "Campagna Social Media - Matera Sassi",
      location: "Matera",
      type: "communication",
      status: "active",
      members: 12,
      progress: 85,
      description: "Strategia di comunicazione digitale per eventi culturali",
      skills: ["Social Media", "Content", "Video"],
      impact: "50K+ engagement",
    },
    {
      id: 4,
      title: "App Mobile Percorsi Naturalistici",
      location: "Castelluccio di Norcia",
      type: "website",
      status: "planning",
      members: 6,
      progress: 15,
      description: "Applicazione per scoprire sentieri e punti panoramici",
      skills: ["React Native", "UX/UI", "Cartografia"],
      impact: "300+ km di sentieri mappati",
    },
  ];

  const stats = [
    { label: "Progetti Attivi", value: "24", icon: Globe, trend: "+12%" },
    { label: "Community Members", value: "156", icon: Users, trend: "+28%" },
    { label: "Borghi Coinvolti", value: "18", icon: MapPin, trend: "+6" },
    {
      label: "Impatto Economico",
      value: "€2.4M",
      icon: TrendingUp,
      trend: "+45%",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      case "in-progress":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "planning":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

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

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header con linear sottile */}
      <div className="border-b border-white/10 bg-linear-to-b from-purple-950/20 to-transparent">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <BrainCircuit className="w-12 h-12 text-purple-400 flex items-center justify-center shadow-lg" />

              <div>
                <h1 className="text-2xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  vicus.tech
                </h1>
                <p className="text-sm text-gray-400">
                  La community che dà nuova vita ai borghi d'Italia
                </p>
              </div>
            </div>
            <button className="px-6 py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Nuovo Progetto
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-linear-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-linear-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <stat.icon className="w-5 h-5 text-purple-400" />
                </div>
                <span className="text-emerald-400 text-sm font-semibold">
                  {stat.trend}
                </span>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white/5 backdrop-blur-sm rounded-xl p-1 border border-white/10 w-fit">
          {["projects", "my-projects", "discover"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                activeTab === tab
                  ? "bg-linear-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {tab === "projects" && "Tutti i Progetti"}
              {tab === "my-projects" && "I Miei Progetti"}
              {tab === "discover" && "Scopri"}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-linear-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Header */}
              <div className="p-6 border-b border-white/10">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-linear-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      {getTypeIcon(project.type)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <MapPin className="w-4 h-4" />
                        {project.location}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                      project.status
                    )}`}
                  >
                    {project.status === "active" && "Attivo"}
                    {project.status === "in-progress" && "In Corso"}
                    {project.status === "planning" && "Pianificazione"}
                  </span>
                </div>

                <p className="text-gray-300 text-sm mb-4">
                  {project.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Progresso</span>
                    <span className="text-sm font-semibold text-purple-400">
                      {project.progress}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-purple-500 to-pink-500 rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {[...Array(Math.min(project.members, 4))].map(
                        (_, idx) => (
                          <div
                            key={idx}
                            className="w-8 h-8 rounded-full bg-linear-to-br from-purple-500 to-pink-500 border-2 border-black flex items-center justify-center text-xs font-bold"
                          >
                            {String.fromCharCode(65 + idx)}
                          </div>
                        )
                      )}
                    </div>
                    <span className="text-sm text-gray-400">
                      {project.members} membri
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    {project.impact}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="p-4 bg-white/5 flex items-center justify-between">
                <button className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Contribuisci
                </button>
                <button className="text-sm text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1 group/btn">
                  Dettagli
                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-linear-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Hai un'idea per un borgo?</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Proponi il tuo progetto alla community e trova collaboratori
            appassionati di tech e territorio
          </p>
          <button className="px-8 py-4 bg-linear-to-r from-purple-600 to-pink-600 rounded-xl font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all inline-flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Proponi un Progetto
          </button>
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
