"use client";

import React from 'react';
import project1Pic from './images/project1.jpg'; // Import the image file directly

interface ProjectItem {
  id: number;
  title: string;
  description: string;
  tech: string[];
  imageSrc: any;
}

const myProjects: ProjectItem[] = [
  {
    id: 1,
    title: "E-Commerce Application",
    description: "A digital storefront application featuring fully reactive state structures and custom styles.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    imageSrc: project1Pic // Assign the imported image object
  }
];

export default function ProjectsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">My Projects</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {myProjects.map((project) => (
          <div key={project.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="relative h-48 w-full bg-gray-100 flex items-center justify-center">
              <img 
                src={project.imageSrc?.src || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80"} 
                alt={project.title} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2">{project.title}</h2>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex gap-2">
                {project.tech.map((techItem) => (
                  <span key={techItem} className="bg-blue-50 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded">
                    {techItem}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}