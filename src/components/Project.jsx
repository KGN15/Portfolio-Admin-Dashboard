import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  Send, Code, Globe, Image as ImageIcon, 
  Tag, Plus, Trash2, ExternalLink, Github, 
  ArrowBigLeftDashIcon
} from "lucide-react";
import { Link } from 'react-router-dom';

const inputBase =
  "w-full rounded-xl bg-gray-900/50 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300";

const Label = ({ text }) => (
  <label className="block mb-2 text-sm font-medium text-gray-400">{text}</label>
);

const UPLOAD_API_URL = import.meta.env.VITE_UPLOAD_API;
const GET_PROJECTS_API_URL = import.meta.env.VITE_PROJECT_API;

const Project = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    tags: "",
    img: "",
    repoLink: "",
    liveLink: "",
  });

  // Fetch Projects
  const fetchProjects = async () => {
    try {
      const res = await axios.get(GET_PROJECTS_API_URL);
      setProjects(res.data.projects);
      
      
    } catch (err) {
      console.error("Error fetching projects", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Tags-কে অ্যারেতে কনভার্ট করা (কমা দিয়ে আলাদা করা থাকলে)
      const formattedData = {
        ...formData,
        tags: formData.tags.split(",").map(tag => tag.trim())
      };

      await axios.post(UPLOAD_API_URL, formattedData);
      alert("Project Uploaded Successfully! 🚀");
      setFormData({ name: "", description: "", tags: "", img: "", repoLink: "", liveLink: "" });
      fetchProjects(); // লিস্ট আপডেট করা
    } catch (err) {
      alert("Error uploading project");
      console.error("Upload error", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 lg:p-12 font-sans">

      <Link className="flex w-50 py-4 mt-4 rounded-xl bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all active:scale-95 disabled:opacity-50" to="/dashboard"><ArrowBigLeftDashIcon /> Go to Dashboard</Link>

      {/* --- Header Section --- */}
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-4">
          Project Control Center
        </h1>
        <p className="text-gray-400">Manage and showcase your premium builds with ease.</p>
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">
        
        {/* --- Upload Form (Left Side - 1 Column) --- */}
        <div className="lg:col-span-1">
          <div className="bg-gray-800/40 backdrop-blur-xl p-8 rounded-3xl border border-gray-700 sticky top-10">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Plus className="text-cyan-400" /> New Project
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label text="Project Title" />
                <input name="name" value={formData.name} onChange={handleChange} placeholder="AI Dashboard" className={`${inputBase} px-4 py-2.5`} required />
              </div>

              <div>
                <Label text="Description" />
                <textarea name="description" value={formData.description} onChange={handleChange} rows={3} placeholder="Tell about the tech stack..." className={`${inputBase} px-4 py-2.5 resize-none`} required />
              </div>

              <div>
                <Label text="Tags (comma separated)" />
                <input name="tags" value={formData.tags} onChange={handleChange} placeholder="React, Node, Tailwind" className={`${inputBase} px-4 py-2.5`} required />
              </div>

              <div>
                <Label text="Thumbnail Image URL" />
                <input name="img" value={formData.img} onChange={handleChange} placeholder="https://imgur.com/..." className={`${inputBase} px-4 py-2.5`} required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label text="Repo Link" />
                  <input name="repoLink" value={formData.repoLink} onChange={handleChange} placeholder="GitHub URL" className={`${inputBase} px-4 py-2.5 text-xs`} required />
                </div>
                <div>
                  <Label text="Live Link" />
                  <input name="liveLink" value={formData.liveLink} onChange={handleChange} placeholder="Vercel URL" className={`${inputBase} px-4 py-2.5 text-xs`} required />
                </div>
              </div>

              <button
                disabled={loading}
                className="w-full py-4 mt-4 rounded-xl bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? "Uploading..." : <><Send size={18} /> Publish Project</>}
              </button>
            </form>
          </div>
        </div>

        {/* --- Projects List (Right Side - 2 Columns) --- */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse"></span>
            Live Portfolio ({projects.length})
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.length === 0 ? (
              <p className="text-gray-500 italic">No projects found. Start by adding one!</p>
            ) : (
              projects.map((item) => (
                <div key={item._id} className="group bg-gray-900/40 border border-gray-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-500">
                  <div className="h-44 overflow-hidden relative">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-3 right-3 flex gap-2">
                        <a href={item.repoLink} target="_blank" className="p-2 bg-black/60 rounded-full hover:text-cyan-400"><Github size={16} /></a>
                        <a href={item.liveLink} target="_blank" className="p-2 bg-black/60 rounded-full hover:text-cyan-400"><ExternalLink size={16} /></a>
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                      {item.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {item.tags.map((tag, idx) => (
                        <span key={idx} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Project;