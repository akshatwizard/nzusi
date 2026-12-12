'use client'

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "motion/react"
import { ArrowRight, MapPin, Calendar, BookOpen, History, ExternalLink } from "lucide-react"
import { Section, Wrapper } from "@/components/ui/sections"
import Image from "next/image"
import Link from "next/link"
import { SP_BASE, SP_TITLE } from "@/constant/scientific_programs"

function useCountdown(targetDate: Date) {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

    useEffect(() => {
        const calc = () => {
            const diff = targetDate.getTime() - Date.now()
            if (diff <= 0) return setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
            setTimeLeft({
                days: Math.floor(diff / 86400000),
                hours: Math.floor((diff % 86400000) / 3600000),
                minutes: Math.floor((diff % 3600000) / 60000),
                seconds: Math.floor((diff % 60000) / 1000),
            })
        }
        calc()
        const id = setInterval(calc, 1000)
        return () => clearInterval(id)
    }, [targetDate])

    return timeLeft
}

const NZUSICON_DATE = new Date("2027-10-22T09:00:00+05:30")

function TimeUnit({ value, label, dark }: { value: number; label: string; dark: boolean }) {
    return (
        <div className="flex flex-col items-center">
            <div className={`rounded-xl px-2.5 sm:px-5 py-3 min-w-14 sm:min-w-18 text-center border ${dark
                ? "bg-white/10 border-white/20 backdrop-blur-sm"
                : "bg-fun-blue-900 border-fun-blue-700"
                }`}>
                <span className="text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">
                    {String(value).padStart(2, "0")}
                </span>
            </div>
            <span className={`text-xs mt-1.5 uppercase tracking-wider ${dark ? "text-white/50" : "text-fun-blue-400"}`}>
                {label}
            </span>
        </div>
    )
}

const TOKENS = {
    home: {
        section: "bg-fun-blue-50",
        badgeWrap: "bg-fun-blue-100 border-fun-blue-300",
        badgeDot: "bg-fun-blue-500",
        badgeText: "text-fun-blue-700",
        h2: "text-fun-blue-950",
        accent: "text-fun-blue-500",
        metaText: "text-fun-blue-600",
        metaIcon: "text-fun-blue-400",
        metaDivider: "bg-fun-blue-200",
        body: "text-zinc-500",
        btnPrimary: "bg-fun-blue-500 hover:bg-fun-blue-400 text-white shadow-md shadow-fun-blue-200/60",
        btnSecondary: "border border-fun-blue-300 text-fun-blue-700 hover:bg-fun-blue-50",
        pastRule: "bg-fun-blue-200",
        pastWrap: "bg-white border-fun-blue-100 shadow-sm",
        pastLabel: "text-fun-blue-500",
        pastTitle: "text-fun-blue-950",
        pastBody: "text-zinc-500",
        pastMeta: "text-fun-blue-600",
        pastCardLight: "bg-fun-blue-50 border-fun-blue-100 hover:border-fun-blue-300 hover:bg-white",
        pastCardLightTitle: "text-fun-blue-950",
        pastCardLightBody: "text-zinc-500",
        pastCardLightIcon: "bg-white text-fun-blue-600 border-fun-blue-100",
        card: "bg-fun-blue-950 shadow-2xl shadow-fun-blue-900/20",
        cardLabel: "text-fun-blue-400",
        cardDivider: "from-transparent via-fun-blue-400 to-transparent",
        cardBorder: "border-fun-blue-800",
        cardFooter: "text-fun-blue-400",
        colon: "text-white/30",
    },
    hero: {
        section: "bg-fun-blue-950",
        badgeWrap: "bg-white/10 border-white/20",
        badgeDot: "bg-fun-blue-300",
        badgeText: "text-fun-blue-200",
        h2: "text-white",
        accent: "text-fun-blue-300",
        metaText: "text-fun-blue-200",
        metaIcon: "text-fun-blue-400",
        metaDivider: "bg-fun-blue-700",
        body: "text-fun-blue-300/80",
        btnPrimary: "bg-fun-blue-100 hover:bg-white text-fun-blue-900 shadow-md shadow-fun-blue-950/40",
        btnSecondary: "border border-white/20 text-white hover:bg-white/10",
        pastRule: "bg-white/15",
        pastWrap: "bg-white/5 border-white/10",
        pastLabel: "text-fun-blue-300",
        pastTitle: "text-white",
        pastBody: "text-fun-blue-200/70",
        pastMeta: "text-fun-blue-200",
        pastCardLight: "bg-white/5 border-white/15 hover:bg-white/10",
        pastCardLightTitle: "text-white",
        pastCardLightBody: "text-fun-blue-200/70",
        pastCardLightIcon: "bg-white/10 text-fun-blue-200 border-white/15",
        card: "bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl shadow-black/30",
        cardLabel: "text-white/50",
        cardDivider: "from-transparent via-white/30 to-transparent",
        cardBorder: "border-white/10",
        cardFooter: "text-fun-blue-300/70",
        colon: "text-white/20",
    },
} as const

type Variant = keyof typeof TOKENS

type Props = {
    variant?: Variant
    bgImage?: string
}

export default function NZUSICONBanner({ variant = "home", bgImage }: Props) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-60px" })
    const time = useCountdown(NZUSICON_DATE)
    const t = TOKENS[variant]
    const isHero = variant === "hero"

    return (
        <Section className={`relative overflow-hidden ${t.section}`}>
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {isHero ? (
                    <>
                        {bgImage && (
                            <Image
                                src={bgImage}
                                alt="Event Hero Image"
                                aria-hidden
                                fill
                                className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.18]"
                                priority
                            />
                        )}

                        {/* linear overlay — stronger at bottom for legibility */}
                        <div className="absolute inset-0 bg-linear-to-b from-fun-blue-950/50 via-fun-blue-950/75 to-fun-blue-950" />

                        {/* Atmospheric orb */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-175 h-100 rounded-full bg-fun-blue-600/15 blur-[120px]" />

                        {/* Dot grid texture */}
                        <div
                            className="absolute inset-0 opacity-[0.035]"
                            style={{
                                backgroundImage: "radial-linear(circle, #c2dcf5 1px, transparent 1px)",
                                backgroundSize: "30px 30px",
                            }}
                        />

                        {/* Bottom separator */}
                        <div className="absolute bottom-0 inset-x-0 h-px bg-linear-to-r from-transparent via-fun-blue-700/50 to-transparent" />
                    </>
                ) : (
                    <>
                        {/* Home: warm soft orbs */}
                        <div className="absolute -bottom-20 -right-20 w-125 h-125 rounded-full bg-fun-blue-400/10 blur-3xl" />
                        <div className="absolute top-0 left-0 w-75 h-75 rounded-full bg-fun-blue-200/20 blur-3xl" />
                        {/* fun-blue top accent line */}
                        <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-fun-blue-400/60 to-transparent" />
                    </>
                )}
            </div>

            <Wrapper
                ref={ref}
                className={`relative z-10 ${isHero ? "lg:pt-42 pt-36 md:pt-38 " : ""}`}
            >
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                    {/* Left col */}
                    <div className="flex-1 text-center lg:text-left">

                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5 }}
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-5 ${t.badgeWrap}`}
                        >
                            <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${t.badgeDot}`} />
                            <span className={`text-xs font-semibold tracking-widest uppercase ${t.badgeText}`}>
                                Flagship Event · NZUSI 2027
                            </span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h2
                            initial={{ opacity: 0, y: 24 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                            className={`text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 ${t.h2}`}
                        >
                            NZUSICON{" "}
                            <em className={`not-italic ${t.accent}`}>2027</em>
                        </motion.h2>

                        {/* Date + Location */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-6"
                        >
                            <div className={`flex items-center gap-2 text-sm font-medium ${t.metaText}`}>
                                <Calendar size={14} className={t.metaIcon} />
                                October 22–24, 2027
                            </div>
                            <div className={`hidden sm:block w-px h-4 ${t.metaDivider}`} />
                            <div className={`flex items-center gap-2 text-sm font-medium ${t.metaText}`}>
                                <MapPin size={14} className={t.metaIcon} />
                                Hyatt Regency, Dehradun, Uttarakhand
                            </div>
                        </motion.div>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.25 }}
                            className={`text-sm leading-relaxed mb-8 max-w-sm mx-auto lg:mx-0 ${t.body}`}
                        >
                            The 37th Annual Conference of the North Zone Chapter of the Urological Society
                            of India, in Devbhoomi — plenary and scientific sessions with lectures, debates
                            and free papers, hands-on skill training, and Garhwali and Kumaoni cultural evenings.
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
                        >
                            {/* Register Now hidden until NZUSI opens registration on nzusi.org */}
                            <Link
                                href="/nzusicon-2027"
                                className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-colors duration-200 ${t.btnPrimary}`}
                            >
                                About NZUSICON 2027 <ArrowRight size={14} />
                            </Link>
                            <Link
                                href="https://icsglobalevents.com/demo/NZUSICON-2027/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 ${t.btnSecondary}`}
                            >
                                NZUSICON &apos;27 Website <ExternalLink size={14} />
                            </Link>
                        </motion.div>

                    </div>

                    {/* Right col — countdown card */}
                    <motion.div
                        initial={{ opacity: 0, x: 32 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className={`rounded-3xl px-5 py-8 sm:p-8 md:p-10 flex flex-col items-center gap-6 w-full lg:w-auto shrink-0 ${t.card}`}
                    >
                        <div className="text-center">
                            <p className={`text-xs font-semibold tracking-widest uppercase mb-2 ${t.cardLabel}`}>
                                Starts In
                            </p>
                            <div className={`w-10 h-0.5 mx-auto bg-linear-to-r ${t.cardDivider}`} />
                        </div>

                        <div className="flex items-start gap-1.5 sm:gap-3">
                            <TimeUnit value={time.days} label="Days" dark={isHero} />
                            <span className={`text-2xl sm:text-3xl font-light mt-3 ${t.colon}`}>:</span>
                            <TimeUnit value={time.hours} label="Hours" dark={isHero} />
                            <span className={`text-2xl sm:text-3xl font-light mt-3 ${t.colon}`}>:</span>
                            <TimeUnit value={time.minutes} label="Mins" dark={isHero} />
                            <span className={`text-2xl sm:text-3xl font-light mt-3 ${t.colon}`}>:</span>
                            <TimeUnit value={time.seconds} label="Secs" dark={isHero} />
                        </div>

                        <div className={`border-t pt-5 w-full text-center ${t.cardBorder}`}>
                            <p className={`text-xs leading-relaxed ${t.cardFooter}`}>
                                Devbhoomi Dehradun hosts the<br />
                                37th North Zone Urology Congress
                            </p>
                        </div>
                    </motion.div>
                </div>
                {/* ── NZUSICON 2026: previous edition, a separate full-width subsection ── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.45 }}
                    className="w-full"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <span className={`flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase shrink-0 ${t.pastLabel}`}>
                            <History size={14} /> Previous edition
                        </span>
                        <div className={`h-px flex-1 ${t.pastRule}`} />
                    </div>

                    <div className={`rounded-3xl border p-6 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-12 items-center ${t.pastWrap}`}>
                        {/* Text */}
                        <div className="text-center lg:text-left">
                            <h3 className={`text-3xl md:text-4xl leading-tight mb-3 ${t.pastTitle}`}>
                                NZUSICON 2026
                            </h3>
                            <div className={`flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-2 sm:gap-4 mb-4 text-sm font-medium ${t.pastMeta}`}>
                                <span className="flex items-center gap-2"><Calendar size={14} /> November 27–29, 2026</span>
                                <span className="flex items-center gap-2"><MapPin size={14} /> Amritsar, Punjab</span>
                            </div>
                            <p className={`text-sm md:text-base leading-relaxed ${t.pastBody}`}>
                                The 36th annual conference, on the theme &ldquo;Next-Generation Urology: Integrating
                                Technology, Advancing Science, and Enhancing Surgical Excellence&rdquo;, brought three days
                                of scientific sessions, debates, video masterclasses and hands-on workshops.
                            </p>
                        </div>

                        {/* Two equal link cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Link
                                href="/nzusicon-2026"
                                className={`group flex flex-col h-full rounded-2xl border p-5 text-left transition-colors duration-200 ${t.pastCardLight}`}
                            >
                                <span className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${t.pastCardLightIcon}`}>
                                    <Calendar size={18} />
                                </span>
                                <span className={`font-semibold mb-1.5 ${t.pastCardLightTitle}`}>NZUSICON 2026</span>
                                <span className={`text-sm leading-relaxed flex-1 ${t.pastCardLightBody}`}>
                                    Event page with the dates, venue, theme and highlights of the Amritsar conference.
                                </span>
                                <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${t.accent}`}>
                                    View event <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                                </span>
                            </Link>
                            <Link
                                href={SP_BASE}
                                className={`group flex flex-col h-full rounded-2xl border p-5 text-left transition-colors duration-200 ${isHero
                                    ? "bg-fun-blue-950 border-white/15 hover:bg-fun-blue-900"
                                    : "bg-fun-blue-950 border-fun-blue-950 hover:bg-fun-blue-900"
                                    }`}
                            >
                                <span className="w-10 h-10 rounded-xl border border-white/15 bg-white/10 text-fun-blue-200 flex items-center justify-center mb-4">
                                    <BookOpen size={18} />
                                </span>
                                <span className="font-semibold text-white mb-1.5">{SP_TITLE}</span>
                                <span className="text-sm leading-relaxed text-fun-blue-200/75 flex-1">
                                    The full three-day scientific programme, the selected abstracts and all abstract submissions.
                                </span>
                                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-fun-blue-200">
                                    Open programme <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                                </span>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </Wrapper>
        </Section>
    )
}