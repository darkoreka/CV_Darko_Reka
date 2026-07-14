import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

const contactLinks = [
    {
        href: "mailto:rekadarko@gmail.com",
        label: "Email",
        value: "rekadarko@gmail.com",
        icon: Mail,
    },
    {
        href: "https://github.com/darkoreka",
        label: "GitHub",
        value: "darkoreka",
        icon: Github,
    },
    {
        href: "https://www.linkedin.com/in/darkoreka/",
        label: "LinkedIn",
        value: "darkoreka",
        icon: Linkedin,
    },
];

export function Contact() {
    return (
        <section
            id="contact"
            className="flex justify-center bg-[#eeeeeb] px-4 py-16 text-black dark:bg-[#eeeeeb] dark:text-black md:py-24"
        >
            <div className="container max-w-[1120px]">
                <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                    <div>
                        <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.22em] text-black/55">
                            Contact / open channel
                        </p>
                        <h2 className="text-5xl font-black leading-none text-[#202020] sm:text-6xl lg:text-8xl">
                            Get In Touch
                        </h2>
                    </div>
                    <div className="hidden border border-[#c8c8c2] bg-white px-5 py-4 font-mono text-xs uppercase tracking-[0.18em] text-black/60 md:block">
                        Let&apos;s build something useful
                    </div>
                </div>

                <div className="overflow-hidden border border-[#c8c8c2] bg-[#dededa] shadow-[0_28px_90px_rgba(20,20,20,0.12)]">
                    <div className="grid min-h-12 border-b border-[#c8c8c2] bg-[#e9e9e6] md:grid-cols-[260px_1fr_180px]">
                        <div className="flex items-center gap-3 border-b border-[#c8c8c2] px-4 py-3 md:border-b-0 md:border-r">
                            <span className="grid size-7 place-items-center border-2 border-[#ff6a1a] text-[10px] font-black text-[#ff6a1a]">
                                HI
                            </span>
                            <span className="font-mono text-xs uppercase tracking-[0.16em] text-black/70">
                                Contact matrix
                            </span>
                        </div>
                        <div className="hidden items-center justify-center px-6 font-mono text-[10px] uppercase tracking-[0.18em] text-black/60 md:flex">
                            Email / GitHub / LinkedIn
                        </div>
                        <div className="flex items-center justify-end px-4 py-3 md:border-l md:border-[#c8c8c2]">
                            <span className="bg-[#ff6a1a] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                                Online
                            </span>
                        </div>
                    </div>

                    <div className="bg-[linear-gradient(#c5c5c0_1px,transparent_1px),linear-gradient(90deg,#c5c5c0_1px,transparent_1px)] bg-[size:25%_180px,25%_180px] p-4 md:p-6">
                        <div className="grid gap-4 md:grid-cols-3">
                            {contactLinks.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                                        rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                                        className="group border border-[#202020] bg-[#eeeeeb] shadow-[12px_16px_34px_rgba(0,0,0,0.10)] transition-transform hover:-translate-y-1"
                                    >
                                        <div className="grid grid-cols-[1fr_auto] border-b border-[#c8c8c2]">
                                            <div className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-black/50">
                                                {item.label}
                                            </div>
                                            <div className="grid size-14 place-items-center border-l border-[#c8c8c2] bg-white text-[#ff6a1a] transition-colors group-hover:bg-[#ff6a1a] group-hover:text-white">
                                                <Icon className="size-5" />
                                            </div>
                                        </div>
                                        <div className="p-5">
                                            <p className="font-mono text-sm font-black uppercase tracking-[0.12em] text-[#202020]">
                                                {item.value}
                                            </p>
                                            <p className="mt-5 inline-flex border border-[#202020] bg-white px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-black transition-colors group-hover:bg-[#202020] group-hover:text-white">
                                                Open channel
                                            </p>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
