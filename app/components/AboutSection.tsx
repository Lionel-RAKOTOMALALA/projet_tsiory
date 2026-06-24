import Image from "next/image";

const stats = [
  { label: "Temps de réponse", value: "< 24h" },
  { label: "Mode de travail", value: "Asynchrone" },
  { label: "Fuseau horaire", value: "GMT+3" },
  { label: "Langues", value: "EN · FR" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">

        {/* Left column */}
        <div data-animate="section-header" className="flex-[1.2] w-full">
          <h2 className="text-2xl sm:text-[32px] lg:text-[36px] font-bold text-white leading-[1.15] mb-5 sm:mb-7">
            L&apos;ingénierie comme un <span className="text-yellow-400 whitespace-nowrap">art</span>,{" "}
            pas une simple liste de tâches.
          </h2>

          <div className="space-y-4 mb-8 sm:mb-10 max-w-[420px]">
            <p className="text-zinc-400 text-sm leading-relaxed">
              Je crois que les meilleurs produits naissent d&apos;une collaboration
              étroite entre le design, l&apos;ingénierie et les utilisateurs. Mon
              travail se situe à cette intersection.
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed">
              En dehors de mes missions, j&apos;écris sur l&apos;architecture web,
              je contribue à l&apos;open source et je mentor des développeurs
              à travers l&apos;écosystème tech africain.
            </p>
          </div>

          {/* Stats grid */}
          <div data-animate="stats-grid" className="grid grid-cols-2 sm:max-w-[525px] border border-zinc-800 bg-[#161616] rounded-lg overflow-hidden">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-3 sm:py-4 px-4 sm:px-5 ${
                  i % 2 === 0 ? "border-r border-zinc-800" : ""
                } ${i < 2 ? "border-b border-zinc-800" : ""}`}
              >
                <p className="text-zinc-500 text-[9px] sm:text-[10px] uppercase tracking-widest mb-1.5 sm:mb-2">
                  {stat.label}
                </p>
                <p className="text-white text-[13px] sm:text-[15px] font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: quote card */}
        <div
          data-animate="quote"
          className="flex-1 w-full bg-[#161616] p-6 sm:p-8 flex flex-col justify-between lg:mt-12"
          style={{ clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))" }}
        >
          <blockquote className="text-white text-xs sm:text-sm leading-relaxed font-medium mb-6">
            <svg className="w-4 h-4 text-yellow-400 inline-block mr-1 -mt-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.3 2.6C6.1 4.3 2.7 8.5 2.7 13.2c0 3.3 2.1 5.5 4.7 5.5 2.3 0 4.1-1.8 4.1-4.1 0-2.1-1.5-3.8-3.5-4.1.4-2.4 2.1-4.6 4.5-5.8L11.3 2.6zM21.3 2.6c-5.2 1.7-8.6 5.9-8.6 10.6 0 3.3 2.1 5.5 4.7 5.5 2.3 0 4.1-1.8 4.1-4.1 0-2.1-1.5-3.8-3.5-4.1.4-2.4 2.1-4.6 4.5-5.8L21.3 2.6z" />
            </svg>
            {" "}J&apos;ai eu l&apos;occasion de travailler avec Lionel et je tiens à souligner son sérieux et son implication tout au long de notre collaboration.
            <br /><br />
            Lionel est une personne très agréable avec qui travailler. Il est à l&apos;écoute des consignes, fait preuve d&apos;un réel investissement dans les missions qui lui sont confiées et cherche toujours à produire un travail de qualité.
            <br /><br />
            Son professionnalisme, sa motivation et son sens des responsabilités en font un collaborateur précieux. Travailler avec lui est un véritable plaisir au quotidien.{" "}
            <svg className="w-4 h-4 text-yellow-400 inline-block ml-1 rotate-180" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.3 2.6C6.1 4.3 2.7 8.5 2.7 13.2c0 3.3 2.1 5.5 4.7 5.5 2.3 0 4.1-1.8 4.1-4.1 0-2.1-1.5-3.8-3.5-4.1.4-2.4 2.1-4.6 4.5-5.8L11.3 2.6zM21.3 2.6c-5.2 1.7-8.6 5.9-8.6 10.6 0 3.3 2.1 5.5 4.7 5.5 2.3 0 4.1-1.8 4.1-4.1 0-2.1-1.5-3.8-3.5-4.1.4-2.4 2.1-4.6 4.5-5.8L21.3 2.6z" />
            </svg>
          </blockquote>

          <hr className="border-zinc-700 mb-6" />

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full shrink-0 overflow-hidden relative">
              <Image src="/assets/Hipster.jpeg" alt="Agence Hipster" fill className="object-cover" />
            </div>
            <div>
              <p className="text-white text-sm font-semibold">Agence Hipster</p>
              <p className="text-zinc-500 text-xs">CEO · Lise Delvert</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
