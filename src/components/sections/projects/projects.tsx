import { projects } from "@/lib/data/projects-data";
import { ProjectCard } from "./components/project-card";

export function Projects() {

    return (
        <section
            id="projects"
            className="flex justify-center bg-[#eeeeeb] px-4 py-16 text-black dark:bg-[#eeeeeb] dark:text-black md:py-24"
        >
            <div className="container max-w-[1120px]">
                <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                    <div>
                        <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.22em] text-black/55">
                            Selected work / shipped interfaces
                        </p>
                        <h2 className="text-5xl font-black leading-none text-[#202020] sm:text-6xl lg:text-8xl">
                            Projects
                        </h2>
                    </div>
                    <div className="hidden border border-[#c8c8c2] bg-white px-5 py-4 font-mono text-xs uppercase tracking-[0.18em] text-black/60 md:block">
                        {projects.length} case files
                    </div>
                </div>

                <div className="overflow-hidden border border-[#c8c8c2] bg-[#dededa] shadow-[0_28px_90px_rgba(20,20,20,0.12)]">
                    <div className="grid min-h-12 border-b border-[#c8c8c2] bg-[#e9e9e6] md:grid-cols-[260px_1fr_180px]">
                        <div className="flex items-center gap-3 border-b border-[#c8c8c2] px-4 py-3 md:border-b-0 md:border-r">
                            <span className="grid size-7 place-items-center border-2 border-[#ff6a1a] text-[10px] font-black text-[#ff6a1a]">
                                UI
                            </span>
                            <span className="font-mono text-xs uppercase tracking-[0.16em] text-black/70">
                                Project archive
                            </span>
                        </div>
                        <div className="hidden items-center justify-center px-6 font-mono text-[10px] uppercase tracking-[0.18em] text-black/60 md:flex">
                            Product surfaces / thesis systems / mobile care flows
                        </div>
                        <div className="flex items-center justify-end px-4 py-3 md:border-l md:border-[#c8c8c2]">
                            <span className="bg-[#ff6a1a] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                                Built
                            </span>
                        </div>
                    </div>

                    <div className="bg-[linear-gradient(#c5c5c0_1px,transparent_1px),linear-gradient(90deg,#c5c5c0_1px,transparent_1px)] bg-[size:25%_180px,25%_180px] p-4 md:p-6">
                        <div className="grid gap-5 lg:grid-cols-3">
                            {projects.map((project, index) => (
                                <ProjectCard
                                    key={index}
                                    image={project.image}
                                    title={project.title}
                                    role={project.role}
                                    description={project.description}
                                    link={project.link}
                                    demo={project.demo}
                                    index={index + 1}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
