import { ExternalLink } from "lucide-react";

interface CertificationCardProps {
    title: string;
    issuer: string;
    date: string;
    link?: string;
    description?: string;
    index: number;
}

export function CertificationCard({ title, issuer, date, link, description, index }: CertificationCardProps) {
    return (
        <article className="flex h-full flex-col border border-[#202020] bg-[#eeeeeb] shadow-[12px_16px_34px_rgba(0,0,0,0.10)]">
            <div className="grid grid-cols-[1fr_auto] border-b border-[#c8c8c2]">
                <div className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-black/50">
                    Certificate {String(index).padStart(2, "0")}
                </div>
                <div className="grid min-w-16 place-items-center border-l border-[#c8c8c2] bg-white font-mono text-[10px] font-black text-[#ff6a1a]">
                    {date}
                </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/45">
                    {issuer}
                </p>
                <h3 className="text-2xl font-black leading-tight text-[#202020]">{title}</h3>
                {description && <p className="mt-4 flex-1 text-sm leading-6 text-black/68">{description}</p>}
                {link && (
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex min-h-11 items-center justify-center border border-[#202020] bg-white px-4 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-[#202020] hover:text-white"
                    >
                        View certificate
                        <ExternalLink className="ml-2 size-4" />
                    </a>
                )}
            </div>
        </article>
    );
}
