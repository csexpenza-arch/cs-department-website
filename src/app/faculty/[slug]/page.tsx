
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    GraduationCap,
    BookOpen,
    BriefcaseBusiness,
    Award,
    Download,
    UserRound,
} from "lucide-react";

import { faculty } from "@/content/faculty";
import { AdjacentRoutes } from "@/components/inner/AdjacentRoutes";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return faculty.map((member) => ({
        slug: member.slug,
    }));
}

export async function generateMetadata({
    params,
}: Props): Promise<Metadata> {
    const { slug } = await params;
    const member = faculty.find((item) => item.slug === slug);

    return {
        title: member
            ? `${member.name} | Faculty`
            : "Faculty Profile",
        description: member
            ? `Faculty profile of ${member.name}, Department of Computer Science, St. John's College.`
            : "Faculty profile",
    };
}

export default async function FacultyDetailPage({ params }: Props) {
    const { slug } = await params;
    const member = faculty.find((item) => item.slug === slug);

    if (!member) {
        notFound();
    }

    return (
        <>
            <section className="relative overflow-hidden bg-[#071426] py-16 text-white md:py-24">
                <div className="pointer-events-none absolute -right-32 top-10 size-96 rounded-full bg-cyan-400/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-32 bottom-0 size-96 rounded-full bg-violet-500/10 blur-3xl" />

                <div className="ds-container relative z-10">
                    <Link
                        href="/faculty"
                        className="mb-12 inline-flex items-center gap-2 text-sm text-cyan-300 transition hover:text-white"
                    >
                        <ArrowLeft size={17} />
                        Back to Faculty
                    </Link>

                    <div className="grid items-center gap-10 md:grid-cols-[280px_1fr] md:gap-16">
                        <div className="relative mx-auto w-full max-w-[260px]">
                            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 opacity-60 blur-md" />

                            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/20 bg-[#142640]">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    unoptimized
                                    sizes="260px"
                                    className="object-cover object-top"
                                />
                            </div>
                        </div>

                        <div>
                            <p className="mb-4 font-mono text-xs tracking-[0.25em] text-cyan-300">
                                DEPARTMENT OF COMPUTER SCIENCE / FACULTY PROFILE
                            </p>

                            {member.isHod && (
                                <span className="mb-5 inline-block rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-xs font-bold tracking-widest text-cyan-200">
                                    HEAD OF THE DEPARTMENT
                                </span>
                            )}

                            <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                                {member.name}
                            </h1>

                            <p className="mt-4 text-lg font-medium text-violet-300">
                                {member.role}
                            </p>

                            <div className="mt-8 flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-5">
                                <GraduationCap className="mt-1 shrink-0 text-cyan-300" />
                                <div>
                                    <p className="mb-1 text-xs tracking-widest text-slate-400">
                                        QUALIFICATION
                                    </p>
                                    <p className="text-sm leading-7 text-slate-200">
                                        {member.qualification}
                                    </p>
                                </div>
                            </div>

                            {member.profilePdf && (
                                <div className="mt-6 flex flex-wrap gap-3">
                                    <a
                                        href={member.profilePdf}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        referrerPolicy="no-referrer"
                                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-bold text-[#071426] transition-all duration-300 hover:bg-white"
                                    >
                                        <Download size={17} />
                                        View Official Profile
                                    </a>

                                    <a
                                        href={member.profilePdf}
                                        download
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-300/40 px-5 py-3 text-sm font-semibold text-cyan-300 transition-all duration-300 hover:bg-cyan-300 hover:text-[#071426]"
                                    >
                                        <Download size={17} />
                                        Download PDF
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#0b192c] py-16 md:py-20">
                <div className="ds-container">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-[#101f36] p-7">
                            <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                                <UserRound size={22} />
                            </div>
                            <h2 className="mb-3 text-xl font-semibold text-white">
                                About
                            </h2>
                            <p className="text-sm leading-7 text-slate-400">
                                {member.bio ||
                                    "Faculty profile information will be updated soon."}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-[#101f36] p-7">
                            <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                                <BookOpen size={22} />
                            </div>
                            <h2 className="mb-3 text-xl font-semibold text-white">
                                Areas of Expertise
                            </h2>
                            {member.expertise.length > 0 ? (
                                <ul className="space-y-3">
                                    {member.expertise.map((item) => (
                                        <li
                                            key={item}
                                            className="text-sm text-slate-300"
                                        >
                                            <span className="mr-2 text-cyan-300">✦</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-sm leading-7 text-slate-400">
                                    Expertise details will be updated soon.
                                </p>
                            )}
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-[#101f36] p-7">
                            <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                                <BriefcaseBusiness size={22} />
                            </div>
                            <h2 className="mb-3 text-xl font-semibold text-white">
                                Experience
                            </h2>
                            <p className="text-sm leading-7 text-slate-400">
                                {member.experience ||
                                    "Experience details will be updated soon."}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-[#101f36] p-7">
                            <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
                                <Award size={22} />
                            </div>
                            <h2 className="mb-3 text-xl font-semibold text-white">
                                Achievements
                            </h2>
                            {member.achievements.length > 0 ? (
                                <ul className="space-y-3">
                                    {member.achievements.map((item) => (
                                        <li
                                            key={item}
                                            className="text-sm text-slate-300"
                                        >
                                            <span className="mr-2 text-amber-300">✦</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-sm leading-7 text-slate-400">
                                    Achievement details will be updated soon.
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="mt-12 text-center">
                        <Link
                            href="/faculty"
                            className="inline-flex items-center gap-2 rounded-lg border border-cyan-300/30 px-6 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-300 hover:text-[#071426]"
                        >
                            <ArrowLeft size={16} />
                            Return to All Faculty
                        </Link>
                    </div>
                </div>
            </section>

            <AdjacentRoutes route="/faculty" />
        </>
    );
}
