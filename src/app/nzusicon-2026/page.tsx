import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, Bot, Brain, Video, Users } from 'lucide-react'
import { Section, Wrapper } from '@/components/ui/sections'
import { ConferenceHero, SectionHeading, InfoCard, LinkCard } from '@/components/conference/conference-ui'
import { SP_BASE, SP_DEFAULT_SLUG, SP_NAV, SP_TITLE } from '@/constant/scientific_programs'

export const metadata: Metadata = {
    title: 'NZUSICON 2026 – 36th Annual Conference, Amritsar | NZUSI',
    description:
        'NZUSICON 2026, the 36th Annual Conference of the North Zone Chapter of the Urological Society of India, held in Amritsar, Punjab, on 27–29 November 2026.',
    alternates: { canonical: '/nzusicon-2026' },
}

const STATS = [
    { value: '3', label: 'Days of scientific sessions' },
    { value: '4', label: 'Parallel halls' },
    { value: '328', label: 'Abstracts submitted' },
    { value: '30', label: 'Selected-abstract sessions' },
]

const FOCUS = [
    {
        icon: <Users size={18} />,
        title: 'Debates & case-based discussions',
        text: 'Uro-oncology, stone disease, reconstructive, functional and paediatric urology.',
    },
    {
        icon: <Bot size={18} />,
        title: 'Robotic surgery',
        text: 'Robotic surgery across oncology, reconstruction and kidney transplantation.',
    },
    {
        icon: <Brain size={18} />,
        title: 'Artificial intelligence',
        text: 'Sessions on AI in clinical practice, research and academic work.',
    },
    {
        icon: <Video size={18} />,
        title: 'Hands-on learning',
        text: 'Video masterclasses, moderated presentations and hands-on workshops.',
    },
]

const href = (slug: string) => (slug === SP_DEFAULT_SLUG ? SP_BASE : `${SP_BASE}/${slug}`)

export default function NZUSICON2026Page() {
    return (
        <main className='w-full bg-fun-blue-50'>
            <ConferenceHero
                label='36th Annual Conference · Concluded'
                title='NZUSICON'
                accent='2026'
                subtitle='The 36th Annual Conference of the North Zone Chapter of the Urological Society of India, held in Amritsar.'
                date='27–29 November 2026'
                location='Amritsar, Punjab'
            />

            <Section>
                <Wrapper className='gap-14! md:gap-16!'>
                    {/* Theme & about */}
                    <div>
                        <SectionHeading eyebrow='Theme'>
                            Next-Generation Urology:{' '}
                            <em className='not-italic text-fun-blue-400'>
                                Integrating Technology, Advancing Science, and Enhancing Surgical Excellence
                            </em>
                        </SectionHeading>
                        <p className='text-zinc-600 text-sm md:text-base leading-relaxed max-w-3xl'>
                            Over three days in Amritsar, NZUSICON 2026 brought together the ideas, evidence and practical skills
                            shaping urology, with paper, poster and video presentations from across the urological community and
                            dedicated forums on the education of future urologists and real-world challenges in practice.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                        {STATS.map((s) => (
                            <div key={s.label} className='rounded-2xl bg-white border border-fun-blue-100 shadow-sm p-5 text-center'>
                                <p className='text-3xl md:text-4xl font-bold text-fun-blue-900 tabular-nums'>{s.value}</p>
                                <p className='text-xs text-zinc-500 mt-1'>{s.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Focus areas */}
                    <div>
                        <SectionHeading eyebrow='Programme'>Programme highlights</SectionHeading>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
                            {FOCUS.map((f) => (
                                <InfoCard key={f.title} icon={f.icon} title={f.title}>
                                    {f.text}
                                </InfoCard>
                            ))}
                        </div>
                    </div>

                    {/* Scientific programme & abstracts */}
                    <div className='rounded-3xl bg-fun-blue-950 border border-fun-blue-800 p-6 md:p-10'>
                        <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8'>
                            <div>
                                <span className='text-[11px] font-semibold tracking-widest uppercase text-fun-blue-400'>
                                    Programme &amp; abstracts
                                </span>
                                <h2 className='text-2xl md:text-3xl text-white mt-1'>{SP_TITLE}</h2>
                                <p className='text-sm text-fun-blue-200/70 leading-relaxed mt-2 max-w-2xl'>
                                    The full three-day scientific programme hall by hall, the abstracts selected for presentation,
                                    and all 328 abstract submissions.
                                </p>
                            </div>
                            <Link
                                href={SP_BASE}
                                className='shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-fun-blue-100 hover:bg-white text-fun-blue-900 font-semibold text-sm transition-colors'
                            >
                                <BookOpen size={15} /> Open the programme <ArrowRight size={14} />
                            </Link>
                        </div>
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                            {SP_NAV.map((g) => (
                                <div key={g.label}>
                                    <p className='text-xs font-semibold uppercase tracking-wider text-fun-blue-300 mb-2'>{g.label}</p>
                                    <ul className='flex flex-col gap-1.5'>
                                        {g.items.map((item) => (
                                            <li key={item.slug}>
                                                <Link
                                                    href={href(item.slug)}
                                                    className='text-sm text-fun-blue-100/80 hover:text-white hover:underline underline-offset-2'
                                                >
                                                    {item.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Next edition */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <LinkCard
                            eyebrow='Next edition'
                            title='NZUSICON 2027 · Dehradun'
                            text='The 37th Annual Conference, 22–24 October 2027 at Hyatt Regency, Dehradun, Uttarakhand.'
                            href='/nzusicon-2027'
                            cta='View NZUSICON 2027'
                        />
                        <LinkCard
                            eyebrow='Calendar'
                            title='Events 2026'
                            text='All NZUSI and USI events of 2026: webinars, CMEs, conclaves and conferences.'
                            href='/events'
                            cta='View Events 2026'
                        />
                    </div>
                </Wrapper>
            </Section>
        </main>
    )
}
