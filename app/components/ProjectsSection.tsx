"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const categories = ["Tous", "Application", "Plateforme", "Portfolio", "Stage"];

const techIcons: Record<string, string> = {
  "React": "/assets/icons8-react-24%201.png",
  "React Native": "/assets/icons8-react-24%201.png",
  "Node.js": "/assets/icons8-nodejs-48%201.png",
  "Express": "/assets/express.png",
  "MongoDB": "/assets/icons8-mongodb-24%201.png",
  "Chakra UI": "/assets/chackra.png",
  "Laravel": "/assets/laravel.png",
  "MySQL": "/assets/MySQL.png",
  "Tailwind CSS": "/assets/icons8-tailwind-css-48%201.png",
  "Expo": "/assets/icons8-expo-50%201.png",
  "NestJS": "/assets/icons8-nestjs-48%201.png",
  "OpenAI": "/assets/icons8-chatgpt-50%201.png",
  "Stripe": "/assets/icons8-vector-50%201.png",
  "Next.js": "/assets/Next.js.png",
  "Django": "/assets/django.png",
  "PostgreSQL": "/assets/icons8-postgresql-48%201.png",
  "GraphQL": "/assets/icons8-graphql-48%201.png",
  "TypeScript": "/assets/icons8-typescript-48%201.png",
};

const projects = [
  {
    id: "01",
    title: "Gescarea",
    description: "Application web de suivi des carrières des employés développée pour le Ministère des Finances. Gestion administrative, mouvements des effectifs et statistiques RH.",
    category: "Stage",
    year: "2024",
    tags: ["React", "Node.js", "Express", "MongoDB", "Chakra UI"],
    image: "/assets/gescarea.jpg",
    link: "#",
  },
  {
    id: "02",
    title: "Brocoding Portfolio",
    description: "Site vitrine développé pour présenter Brocoding, ses services numériques et ses réalisations, avec une partie administration permettant de gérer facilement le contenu du site.",
    category: "Portfolio",
    year: "2025",
    tags: ["Laravel", "MySQL", "React", "Tailwind CSS"],
    image: "/assets/brocoding.png",
    link: "https://brocoding.dev/",
  },
  {
    id: "03",
    title: "Hipster.IA",
    description: "Application mobile développée pour Agence Hipster, permettant de générer automatiquement des contenus publicitaires, flyers, affiches et textes marketing grâce à l'intelligence artificielle.",
    category: "Application IA",
    year: "2026",
    tags: ["Expo", "React Native", "NestJS", "OpenAI", "Stripe"],
    image: "/assets/hipsteria.png",
    link: "https://www.hipster-ia.fr/",
  },
  {
    id: "04",
    title: "CIT Booking",
    description: "Plateforme web de réservation développée pour le Centre d'Information Touristique à Toliara, permettant de rechercher et réserver des hôtels, restaurants, locations et attractions dans la région Sud de Madagascar.",
    category: "Plateforme touristique",
    year: "2025",
    tags: ["Next.js", "NestJS"],
    image: "/assets/CIT.png",
    link: "#",
  },
  {
    id: "05",
    title: "Centre Vonjy",
    description: "Application SIG développée pour l'ONG Vonjy à Toliara, permettant de cartographier, consulter et mettre à jour les institutions et services disponibles dans le district d'Ampanihy Ouest.",
    category: "Application SIG",
    year: "2025",
    tags: ["React", "Django"],
    image: "/assets/Vonjy.png",
    link: "https://www.geoampanihy.com/",
  },
];

const CUT = "polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)";

export default function ProjectsSection() {
  const [active, setActive] = useState("Tous");

  const filtered =
    active === "Tous" ? projects : projects.filter((p) => p.category.includes(active));

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div data-animate="section-header" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
            Projets <span className="text-yellow-400">récents.</span>
          </h2>
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`text-xs px-4 py-1.5 rounded-full transition-colors ${
                  active === cat
                    ? "bg-yellow-400 text-black font-semibold"
                    : "text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((project) => (
            <div
              key={project.id}
              data-animate="card"
              className="group flex flex-col p-[1px] bg-zinc-700/60 hover:bg-zinc-600 transition-colors rounded-tl-[5px] rounded-tr-[5px] rounded-bl-[5px]"
              style={{ clipPath: CUT }}
            >
              <Link
                href={project.link}
                target={project.link !== "#" ? "_blank" : undefined}
                rel={project.link !== "#" ? "noopener noreferrer" : undefined}
                className="flex flex-col flex-1 bg-[#111] rounded-tl-[4px] rounded-tr-[4px] rounded-bl-[4px]"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden rounded-tl-[4px] rounded-tr-[4px]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>

                <div className="p-4 sm:p-6">
                  <p className="text-zinc-500 text-[10px] sm:text-[11px] uppercase tracking-widest mb-2 sm:mb-3">
                    {project.category} &middot; {project.year}
                  </p>

                  <div className="flex items-start justify-between gap-3 sm:gap-4 mb-2 sm:mb-3">
                    <h3 className="text-white font-bold text-base sm:text-xl leading-snug">
                      {project.title}
                    </h3>
                    <span className="text-zinc-600 text-lg sm:text-xl shrink-0 group-hover:text-yellow-400 transition-colors">
                      &#8599;
                    </span>
                  </div>

                  <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-5">
                    {project.description}
                  </p>

                  <div className="flex items-center gap-2 flex-wrap">
                    {project.tags.map((tag) => (
                      techIcons[tag] ? (
                        <div key={tag} className="relative w-5 h-5 sm:w-6 sm:h-6" title={tag}>
                          <Image src={techIcons[tag]} alt={tag} fill className="object-contain" />
                        </div>
                      ) : (
                        <span
                          key={tag}
                          className="text-zinc-400 text-[11px] sm:text-xs bg-zinc-800/80 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      )
                    ))}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
