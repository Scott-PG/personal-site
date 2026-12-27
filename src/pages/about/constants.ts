type SkillGroup = {
  title: string;
  skillList: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages and APIs",
    skillList: [
      "JavaScript",
      "Typescript",
      "Go",
      "Ruby",
      "REST",
      "GraphQL",
      "gRPC",
      "Common Expression Language",
    ],
  },
  {
    title: "Frontend",
    skillList: [
      "HTML",
      "CSS",
      "Sass/SCSS",
      "JSS",
      "React",
      "Angular",
      "Tailwind",
      "Chakra",
      "Bootstrap",
      "Material UI",
    ],
  },
  {
    title: "Backend",
    skillList: [
      "GORM",
      "OAS",
      "Node.js",
      "MongoDB",
      "Express.js",
      "Rails",
      "SQL",
      "PostgreSQL",
    ],
  },
  {
    title: "Tooling",
    skillList: [
      "Git",
      "Github",
      "Vite",
      "Vitest",
      "Jest",
      "RTL",
      "Webpack",
      "Buildkite",
      "AWS",
      "Datadog",
      "Google Cloud Provider",
      "Fastly",
    ],
  },
  {
    title: "Process",
    skillList: [
      "Agile/Scrum",
      "CI/CD",
      "Code review",
      "Technical writing",
      "Testing/TDD",
      "Algorithms",
      "Data structures",
    ],
  },
  {
    title: "Collaboration",
    skillList: [
      "Mentorship",
      "Accessibility",
      "Product derisking",
      "Initiative planning",
      "Project leadership",
    ],
  },
];
