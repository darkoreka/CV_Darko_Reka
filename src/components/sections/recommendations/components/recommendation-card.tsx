interface RecommendationCardProps {
    text: string;
    name: string;
    description: string | { text: string; link: string; linkText: string };
    index: number;
}

export function RecommendationCard({ text, name, description, index }: RecommendationCardProps) {
    return (
        <article className="flex h-full flex-col border border-[#202020] bg-[#eeeeeb] shadow-[12px_16px_34px_rgba(0,0,0,0.10)]">
            <div className="grid grid-cols-[auto_1fr_auto] border-b border-[#c8c8c2]">
                <div className="grid size-16 place-items-center border-r border-[#c8c8c2] bg-white text-2xl font-black text-[#202020]">
                    {name.charAt(0)}
                </div>
                <div className="px-4 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/45">
                        Reference {String(index).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 text-xl font-black leading-tight text-[#202020]">{name}</h3>
                </div>
                <div className="hidden min-w-14 place-items-center border-l border-[#c8c8c2] bg-[#ff6a1a] font-mono text-[10px] font-black uppercase text-white sm:grid">
                    Rec
                </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <p className="mb-5 text-sm leading-6 text-black/58">
                    {typeof description === "string" ? (
                        description
                    ) : (
                        <>
                            {description.text}
                            <a
                                href={description.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold underline decoration-black/35 underline-offset-4 hover:text-[#ff6a1a]"
                            >
                                {description.linkText}
                            </a>
                        </>
                    )}
                </p>
                <blockquote className="border-l-4 border-[#ff6a1a] pl-5 text-base leading-7 text-black/78">
                    &quot;{text}&quot;
                </blockquote>
            </div>
        </article>
    );
}
