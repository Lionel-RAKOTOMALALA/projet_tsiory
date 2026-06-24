import Image from "next/image";

const experiences = [
  {
    id: "01",
    period: "2026 — Présent",
    title: "Tech Lead Backend",
    company: "Miranga",
    description:
      "Développement d'une plateforme web de dépôt et gestion de CV avec Laravel, API REST, paiement en ligne et espace d'administration.",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5Z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    id: "02",
    period: "2026",
    title: "Développeur Full Stack",
    company: "Hipster France",
    description:
      "Développement d'une application mobile IA pour générer des contenus marketing avec React Native, NestJS, GraphQL, Stripe et OpenAI.",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: "03",
    period: "2025",
    title: "Développeur Mobile Full Stack",
    company: "ENISMS",
    description:
      "Création d'une application mobile de gestion d'étudiants et de messagerie avec React Native, Expo, SQLite et Zustand.",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><path d="M12 18h.01" />
      </svg>
    ),
  },
  {
    id: "04",
    period: "2025",
    title: "Tech Lead Backend",
    company: "Brocoding",
    description:
      "Conception des APIs REST sécurisées avec Laravel, mise en place de la base de données et accompagnement technique de l'équipe.",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: "05",
    period: "2025",
    title: "Développeur Full Stack",
    company: "Eductech",
    description:
      "Conception d'une application mobile SIG pour répertorier les services disponibles dans les fokontany du district d'Ampanihy.",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
    ),
  },
  {
    id: "06",
    period: "2024",
    title: "Stagiaire Développeur Full Stack",
    company: "Ministère des Finances",
    description:
      "Réalisation d'une application de suivi des carrières des agents avec la stack MERN et Chakra UI.",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" />
      </svg>
    ),
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-20 xl:gap-56 items-start">

        {/* Left column */}
        <div data-animate="section-header" className="w-full lg:w-60 xl:w-72 shrink-0 flex flex-col lg:pb-40">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.2] text-white mb-4 sm:mb-5">
            Six ans, <span className="text-yellow-400">à construire.</span>
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
            Du freelance à mes débuts jusqu&apos;au lead engineering
            pour des équipes financées.
          </p>
        </div>

        {/* Right column: timeline */}
        <div className="flex-1 w-full min-w-0">
          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              data-animate="timeline"
              className={`flex flex-col sm:flex-row gap-2 sm:gap-6 lg:gap-10 items-start ${i === 0 ? "pt-2 pb-6" : "border-t border-zinc-800 py-6"}`}
            >
              <span className="shrink-0 text-zinc-500 text-xs sm:text-sm sm:w-28 sm:pt-0.5">
                {exp.period}
              </span>

              <div className="min-w-0">
                <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                  <div className="w-[22px] h-[22px] rounded-[4px] bg-zinc-800 flex items-center justify-center shrink-0">
                    {exp.icon}
                  </div>
                  <span className="text-white text-xs sm:text-sm font-semibold">
                    {exp.title}
                  </span>
                  <span className="text-zinc-500 text-xs sm:text-sm">
                    &middot; {exp.company}
                  </span>
                </div>
                <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed break-words">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Paper airplane */}
      <div className="absolute bottom-[37%] left-0 pointer-events-none hidden xl:block">
        <Image
          src="/assets/avionEnPapier.png"
          alt=""
          width={300}
          height={230}
          className="opacity-90"
        />
      </div>
    </section>
  );
}

