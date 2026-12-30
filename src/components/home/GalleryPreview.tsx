
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Camera, Images } from "lucide-react";
import { galleryYears } from "@/content/gallery";
import { Reveal } from "@/components/ui/Reveal";

export function GalleryPreview() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#081426] py-20 text-white"
    >
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3 text-cyan-400">
                <Camera size={16} />
                <span className="text-[11px] font-semibold tracking-[0.3em]">
                  MOMENTS THAT MATTER
                </span>
              </div>

              <h2 className="text-4xl font-bold md:text-5xl">
                Beyond the
                <span className="block text-cyan-400">Classroom.</span>
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-400">
                Experiences, celebrations and memories from our department.
              </p>
            </div>

            <Link
              href="/gallery"
              className="flex w-fit items-center gap-2 text-sm text-cyan-300 transition hover:text-white"
            >
              Explore Gallery <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>

        <div className="space-y-16">
          {galleryYears.map((year, yearIndex) => (
            <div key={year.year}>
              <Reveal>
                <div className="mb-7 flex items-center gap-4">
                  <span className="text-[10px] tracking-[0.25em] text-cyan-400">
                    YEAR 0{yearIndex + 1}
                  </span>

                  <div className="h-px flex-1 bg-white/10" />

                  <h3 className="text-xl font-bold">{year.year}</h3>
                </div>
              </Reveal>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {year.items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: (index % 4) * 0.06,
                    }}
                    className="group"
                    style={{ perspective: "900px" }}
                  >
                    <motion.article
                      whileHover={{
                        y: -7,
                        rotateX: 3,
                        rotateY: index % 2 === 0 ? -3 : 3,
                        scale: 1.02,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 18,
                      }}
                      style={{ transformStyle: "preserve-3d" }}
                      className="overflow-hidden rounded-xl border border-cyan-300/15 bg-[#10243b] p-1.5 shadow-lg transition-colors group-hover:border-cyan-300/50"
                    >
                      <Link
                        href={`/gallery#${item.id}`}
                        className="block"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-800">
                          <Image
                            src={item.images[0]}
                            alt={item.title}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />

                          <span className="absolute left-2 top-2 rounded-full bg-[#081426]/80 px-2 py-1 text-[9px] text-cyan-200 backdrop-blur">
                            {item.category}
                          </span>

                          <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-[#081426]/85 px-2 py-1 text-[10px] text-white backdrop-blur">
                            <Images size={11} />
                            {item.images.length} Photos
                          </span>
                        </div>

                        <div className="px-2 pb-2 pt-3">
                          <h4 className="line-clamp-2 text-xs font-semibold leading-5 text-white transition-colors group-hover:text-cyan-300 sm:text-sm">
                            {item.title}
                          </h4>

                          {item.date && (
                            <p className="mt-1 text-[10px] text-slate-400">
                              {item.date}
                            </p>
                          )}
                        </div>
                      </Link>
                    </motion.article>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 px-6 py-2.5 text-xs text-cyan-300 transition hover:bg-cyan-400 hover:text-[#081426]"
          >
            View All Memories <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
