
import DisplayCard from "@/components/site/displayCard";
import { projects } from "@/lib/projects";

export default function ProjectPage() {
  return (
    <div data-centered className="w-full">
      <h1 className="text-2xl font-bold">Project Page</h1>

      <p className="mt-6">
        A list of all the projects I have worked on.
      </p>

      <div className="my-6 h-px w-full bg-border" />

      <div className="flex w-full flex-wrap justify-center gap-5">
        {projects.map((project) => (
          <div key={project.title} className="flex w-full lg:w-[calc(50%-0.625rem)]">
            <DisplayCard
              title={project.title}
              date={project.date}
              description={project.desc}
              ghLink={project.ghLink}
              slug={project.slug}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
