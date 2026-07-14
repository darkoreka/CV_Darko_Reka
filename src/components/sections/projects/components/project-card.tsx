"use client"

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Play, X } from "lucide-react";

interface ProjectCardProps {
    image: string;
    title: string;
    role: string;
    description: string;
    link?: string;
    demo?: string;
    index: number;
}

export function ProjectCard({ image, title, role, description, link, demo, index }: ProjectCardProps) {
    const [showVideo, setShowVideo] = useState(false);

    const handleVideoEnd = () => {
        setShowVideo(false);
    };

    return (
        <article className="flex h-full flex-col border border-[#202020] bg-[#eeeeeb] shadow-[12px_16px_34px_rgba(0,0,0,0.10)]">
            <div className="grid grid-cols-[1fr_auto] border-b border-[#c8c8c2]">
                <div className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-black/50">
                    Case file {String(index).padStart(2, "0")}
                </div>
                <div className="grid min-w-14 place-items-center border-l border-[#c8c8c2] bg-white font-mono text-[10px] font-black uppercase text-[#ff6a1a]">
                    {demo ? "Demo" : "Live"}
                </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden border-b border-[#c8c8c2] bg-white">
                {showVideo && demo ? (
                    <video
                        src={demo}
                        controls
                        autoPlay
                        className="h-full w-full bg-black object-contain"
                        onEnded={handleVideoEnd}
                    />
                ) : (
                    <Image
                        src={image}
                        alt={title}
                        className="h-full w-full object-contain p-6"
                        width={640}
                        height={480}
                    />
                )}
            </div>

            <div className="flex flex-1 flex-col p-5">
                <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/45">
                    {role}
                </p>
                <h3 className="text-2xl font-black leading-tight text-[#202020]">{title}</h3>
                <p className="mt-4 flex-1 text-sm leading-6 text-black/68">{description}</p>

                <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {link && (
                        <Link
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center justify-center border border-[#202020] bg-white px-4 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-[#202020] hover:text-white"
                        >
                            Visit
                            <ExternalLink className="ml-2 size-4" />
                        </Link>
                    )}
                    {demo && (
                        <button
                            type="button"
                            onClick={() => setShowVideo((current) => !current)}
                            className="inline-flex min-h-11 items-center justify-center border border-[#ff6a1a] bg-[#ff6a1a] px-4 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#e85d12]"
                        >
                            {showVideo ? "Close demo" : "Show demo"}
                            {showVideo ? <X className="ml-2 size-4" /> : <Play className="ml-2 size-4" />}
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}
