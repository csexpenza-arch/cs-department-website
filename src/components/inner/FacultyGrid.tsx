
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export type FacultyMember = {
    id: string;
    slug: string;
    name: string;
    role: string;
    qualification: string;
    image: string;
    isHod: boolean;
};

export function FacultyGrid({
    faculty,
}: {
    faculty: FacultyMember[];
}) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={{
                hidden: {},
                visible: {
                    transition: { staggerChildren: 0.1 },
                },
            }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-3"
        >
            {faculty.map((member) => (
                <motion.div
                    key={member.id}
                    variants={{
                        hidden: { opacity: 0, y: 24 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    whileHover={{ y: -6 }}
                    className="h-full"
                >
                    <Link
                        href={`/faculty/${member.slug}`}
                        className={`group relative flex h-full min-h-[250px] flex-col items-center gap-4 overflow-hidden rounded-2xl border p-5 text-center transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${member.isHod
                            ? "border-cyan-400/50 bg-[#101f36] shadow-[0_0_22px_rgba(0,229,255,0.10)] hover:shadow-[0_0_28px_rgba(0,229,255,0.20)]"
                            : "border-white/10 bg-[#0d1a2e] hover:border-cyan-400/40 hover:shadow-[0_0_24px_rgba(0,229,255,0.10)]"
                            }`}
                    >
                        {/* Neon accent */}
                        <span className="absolute left-0 top-0 h-12 w-[3px] bg-gradient-to-b from-cyan-300 to-violet-500" />

                        {/* Circular portrait */}

                        {/* Large elegant circular portrait */}
                        <div className="relative size-[140px] shrink-0 rounded-full bg-gradient-to-br from-cyan-300 via-blue-500 to-violet-500 p-[4px] shadow-[0_0_22px_rgba(0,229,255,0.18)]">
                            <div className="relative size-full overflow-hidden rounded-full bg-[#172943]">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    unoptimized
                                    sizes="140px"
                                    className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                        </div>

                        {/* Faculty details */}
                        <div className="w-full min-w-0 flex-1">
                            <div className="mb-2 flex flex-wrap items-center justify-center gap-2">
                                <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-300">
                                    FACULTY / {member.id}
                                </span>

                                {member.isHod && (
                                    <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-2 py-1 text-[9px] font-bold tracking-wider text-cyan-200">
                                        HOD
                                    </span>
                                )}
                            </div>

                            <h3 className="break-words text-base font-semibold leading-snug text-white transition-colors group-hover:text-cyan-300">
                                {member.name}
                            </h3>

                            <p className="mt-2 text-xs font-medium text-violet-300">
                                {member.role}
                            </p>

                            <div className="mt-3 flex items-start justify-center gap-2 text-[11px] leading-relaxed text-slate-400">
                                <GraduationCap
                                    size={15}
                                    className="mt-0.5 shrink-0 text-cyan-400"
                                />
                                <span>{member.qualification}</span>
                            </div>
                        </div>

                        {/* Profile arrow */}
                        <div className="absolute bottom-3 right-3 flex size-8 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-all duration-300 group-hover:border-cyan-300/50 group-hover:bg-cyan-300 group-hover:text-[#071426]">
                            <ArrowUpRight size={17} />
                        </div>
                    </Link>
                </motion.div>
            ))}
        </motion.div>
    );
}
