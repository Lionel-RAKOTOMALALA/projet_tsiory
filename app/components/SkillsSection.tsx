import Image from "next/image";

const domains = [
  {
    id: "01",
    title: "Frontend",
    icon: "/assets/iconFrontend.png",
    level: 95,
    techs: [
      { name: "React",       src: "/assets/icons8-react-24%201.png" },
      { name: "TypeScript",  src: "/assets/icons8-typescript-48%201.png" },
      { name: "Next.js",     src: "/assets/Next.js.png" },
      { name: "Vue.js",      src: "/assets/Vue.js.png" },
      { name: "Tailwind",    src: "/assets/icons8-tailwind-css-48%201.png" },
      { name: "Bootstrap",   src: "/assets/Bootstrap.png" },
      { name: "HTML5",       src: "/assets/HTML5.png" },
      { name: "CSS3",        src: "/assets/CSS3.png" },
      { name: "jQuery",      src: "/assets/jQuery.png" },
      { name: "Vite",        src: "/assets/icons8-vite-48%201.png" },
      { name: "Chakra UI",   src: "/assets/chackra.png" },
    ],
  },
  {
    id: "02",
    title: "Backend",
    icon: "/assets/iconBackend.png",
    level: 92,
    techs: [
      { name: "Node.js",     src: "/assets/icons8-nodejs-48%201.png" },
      { name: "NestJS",      src: "/assets/icons8-nestjs-48%201.png" },
      { name: "Express",     src: "/assets/express.png" },
      { name: "Laravel",     src: "/assets/laravel.png" },
      { name: "Django",      src: "/assets/django.png" },
      { name: "Spring Boot", src: "/assets/springboot.png" },
      { name: "PHP",         src: "/assets/php.png" },
      { name: "GraphQL",     src: "/assets/icons8-graphql-48%201.png" },
      { name: "tRPC",        src: "/assets/trpc.png" },
    ],
  },
  {
    id: "03",
    title: "Base de données",
    icon: "/assets/iconBasededonnee.png",
    level: 88,
    techs: [
      { name: "Vercel", src: "/assets/Firebase.png" },
      { name: "PostgreSQL",  src: "/assets/icons8-postgresql-48%201.png" },
      { name: "MySQL",        src: "/assets/MySQL.png" },
      { name: "SQLite",      src: "/assets/SQLite.png" },
      { name: "MongoDB",     src: "/assets/icons8-mongodb-24%201.png" },
      { name: "Redis",       src: "/assets/icons8-redis-48%201.png" },
      { name: "Prisma",      src: "/assets/icons8-prism-50%201.png" },
    ],
  },
  {
    id: "04",
    title: "DevOps",
    icon: "/assets/iconDevops.png",
    level: 80,
    techs: [
      { name: "AWS",   src: "/assets/icons8-amazon-aws-24%201.png" },
    ],
  },
  {
    id: "05",
    title: "Mobile",
    icon: "/assets/iconMobile.png",
    level: 75,
    techs: [
      { name: "React Native", src: "/assets/icons8-react-24%201.png" },
      { name: "Flutter",      src: "/assets/Flutter.png" },
      { name: "Expo",         src: "/assets/icons8-expo-50%201.png" },
    ],
  },
  {
    id: "06",
    title: "IA / Outils",
    icon: "/assets/iconAI.png",
    level: 78,
    techs: [
      { name: "ChatGPT", src: "/assets/icons8-chatgpt-50%201.png" },
      { name: "Claude",  src: "/assets/icons8-claude-48%201.png" },
      { name: "Vector",  src: "/assets/icons8-vector-50%201.png" },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 border-zinc-900">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div data-animate="section-header" className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-16 mb-10 lg:mb-14">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.15] text-white shrink-0">
            Une <span className="text-yellow-400">boîte à outils</span> moderne,
            <br className="hidden lg:block" />{" "}
            utilisée avec intention.
          </h2>
          <p className="text-zinc-500 text-sm leading-relaxed max-w-sm lg:text-right pt-0 lg:pt-2">
            Six domaines clés, affinés au fil de six années de développement
            de logiciels en production pour des startups, agences et grandes entreprises.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {domains.map(({ id, title, icon, level, techs }) => (
            <div
              key={id}
              data-animate="skill-card"
              className="bg-[#161616] rounded-2xl p-6 flex flex-col gap-4 min-h-[180px]"
            >
              {/* Top: category icon + number */}
              <div className="flex items-start justify-between">
                <div className="relative w-7 h-7">
                  <Image src={icon} alt={title} fill className="object-contain" />
                </div>
                <span className="text-zinc-600 text-xs tabular-nums">{id}</span>
              </div>

              {/* Title */}
              <p className="text-white font-semibold text-base">{title}</p>

              {/* Tech icons */}
              <div className="flex items-center gap-2 flex-wrap">
                {techs.map(({ name, src }) => (
                  <div key={name} className="relative w-6 h-6" title={name}>
                    <Image src={src} alt={name} fill className="object-contain" />
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="mt-auto flex items-center gap-3 pt-2">
                <div className="flex-1 h-px bg-zinc-800 relative overflow-hidden">
                  <div
                    className="absolute left-0 top-0 h-full bg-yellow-400"
                    style={{ width: `${level}%` }}
                  />
                </div>
                <span className="text-zinc-500 text-[11px] tabular-nums shrink-0">
                  {level}%
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
