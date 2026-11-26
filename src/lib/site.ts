export const site = {
  name: "leowulab",
  title: "leowulab | AI & Mobile Engineer",
  description:
    "Tool-using AI agents across enterprise software, games, and edge devices, plus notes on what I build and what breaks along the way.",
  url:
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NODE_ENV === "production"
    ? "https://leowulab.com"
    : "http://localhost:3000"),
  github: "https://github.com/leowulab",
  linkedin: "https://www.linkedin.com/in/wukuanting-leo",
};