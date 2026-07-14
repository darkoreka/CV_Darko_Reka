interface SkillCategoryProps {
    title: string;
    skills: string[];
    index: number;
}

export function SkillCategory({ title, skills, index }: SkillCategoryProps) {
    return (
        <article className="border border-[#202020] bg-[#eeeeeb] shadow-[12px_16px_34px_rgba(0,0,0,0.10)]">
            <div className="grid grid-cols-[1fr_auto] border-b border-[#c8c8c2]">
                <div className="px-4 py-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/45">
                        Module {String(index).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-2xl font-black leading-none text-[#202020]">{title}</h3>
                </div>
                <div className="grid min-w-16 place-items-center border-l border-[#c8c8c2] bg-white font-mono text-xs font-black text-[#ff6a1a]">
                    {skills.length}
                </div>
            </div>
            <div className="grid grid-cols-1">
                {skills.map((skill) => (
                    <div
                        key={skill}
                        className="group flex min-h-14 items-center justify-between border-b border-[#c8c8c2] px-4 py-3 last:border-b-0"
                    >
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-black/70">
                            {skill}
                        </span>
                        <span className="size-2 bg-[#ff6a1a] opacity-55 transition-opacity group-hover:opacity-100" />
                    </div>
                ))}
            </div>
        </article>
    );
}
