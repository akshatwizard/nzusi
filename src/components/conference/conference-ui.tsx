import { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Calendar, MapPin } from 'lucide-react'
import { Section, Wrapper } from '@/components/ui/sections'

/** Dark page header used by the NZUSICON event pages (same look as Scientific Programs). */
export function ConferenceHero({
    label,
    title,
    accent,
    subtitle,
    date,
    location,
}: {
    label: string
    title: string
    accent: string
    subtitle: string
    date: string
    location: string
}) {
    return (
        <Section className='bg-fun-blue-950 relative overflow-hidden'>
            <div
                className='absolute inset-0 opacity-[0.03] pointer-events-none'
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,.8) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.8) 1px,transparent 1px)`,
                    backgroundSize: '36px 36px',
                }}
            />
            <div
                className='absolute -right-16 -bottom-16 w-80 h-80 rounded-full pointer-events-none'
                style={{ background: 'radial-gradient(circle, rgba(24,95,165,0.30) 0%, transparent 70%)' }}
            />
            <Wrapper className='lg:pt-40 pt-36 md:pt-38 pb-12! relative z-10'>
                <div className='flex flex-col gap-3'>
                    <div className='flex items-center gap-2.5'>
                        <div className='h-px w-5 bg-fun-blue-500/50' />
                        <span className='text-fun-blue-400/70 text-[11px] font-medium tracking-widest uppercase'>{label}</span>
                    </div>
                    <h1 className='font-serif text-4xl md:text-5xl lg:text-6xl text-fun-blue-50 leading-[1.08]'>
                        {title} <em className='italic text-fun-blue-400'>{accent}</em>
                    </h1>
                    <p className='text-fun-blue-200/60 text-sm md:text-base leading-relaxed max-w-2xl mt-1'>{subtitle}</p>
                    <div className='flex flex-col sm:flex-row gap-3 sm:gap-5 mt-3'>
                        <span className='inline-flex items-center gap-2 text-sm font-medium text-fun-blue-200'>
                            <Calendar size={15} className='text-fun-blue-400' /> {date}
                        </span>
                        <span className='inline-flex items-center gap-2 text-sm font-medium text-fun-blue-200'>
                            <MapPin size={15} className='text-fun-blue-400' /> {location}
                        </span>
                    </div>
                </div>
            </Wrapper>
        </Section>
    )
}

export function SectionHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
    return (
        <div className='mb-6'>
            <div className='flex items-center gap-3 mb-2'>
                <div className='w-6 h-px bg-fun-blue-400' />
                <span className='text-xs font-semibold tracking-[0.2em] uppercase text-fun-blue-500'>{eyebrow}</span>
            </div>
            <h2 className='text-2xl md:text-3xl text-fun-blue-950 leading-tight'>{children}</h2>
        </div>
    )
}

export function InfoCard({ icon, title, children }: { icon?: ReactNode; title: string; children: ReactNode }) {
    return (
        <div className='rounded-2xl bg-white border border-fun-blue-100 shadow-sm p-5 md:p-6 h-full'>
            <div className='flex items-center gap-2.5 mb-2'>
                {icon && <span className='text-fun-blue-500'>{icon}</span>}
                <h3 className='font-semibold text-fun-blue-950'>{title}</h3>
            </div>
            <div className='text-sm text-zinc-500 leading-relaxed'>{children}</div>
        </div>
    )
}

/** Wide navy card linking to another page. */
export function LinkCard({ eyebrow, title, text, href, cta }: { eyebrow: string; title: string; text: string; href: string; cta: string }) {
    return (
        <Link
            href={href}
            className='group block rounded-2xl bg-fun-blue-950 border border-fun-blue-800 p-6 md:p-7 hover:bg-fun-blue-900 transition-colors'
        >
            <span className='text-[11px] font-semibold tracking-widest uppercase text-fun-blue-400'>{eyebrow}</span>
            <h3 className='text-xl text-white mt-1 mb-2'>{title}</h3>
            <p className='text-sm text-fun-blue-200/70 leading-relaxed mb-4'>{text}</p>
            <span className='inline-flex items-center gap-2 text-sm font-semibold text-fun-blue-100'>
                {cta} <ArrowRight size={14} className='transition-transform group-hover:translate-x-0.5' />
            </span>
        </Link>
    )
}
