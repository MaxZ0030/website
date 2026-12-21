import { notFound } from "next/navigation";
import { projects } from "../projects-data";
import { caseStudies } from "../case-studies";
import CaseStudy from "./CaseStudy";

// One page is generated for every entry in case-studies/index.js
export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) return {};
  return {
    title: `${study.title} | Max Zhou`,
    description: study.tagline,
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) notFound();

  const project = projects.find((p) => p.slug === slug);
  return <CaseStudy study={study} project={project} />;
}
