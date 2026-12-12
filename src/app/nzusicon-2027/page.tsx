import type { Metadata } from 'next'
import { Section, Wrapper } from '@/components/ui/sections'
import { ConferenceHero, SectionHeading, InfoCard, LinkCard } from '@/components/conference/conference-ui'
import { Mic2, BookOpenText, Hand, Music, Plane, TrainFront, Car, Mountain } from 'lucide-react'

export const metadata: Metadata = {
    title: 'NZUSICON 2027 – 37th Annual Conference, Dehradun | NZUSI',
    description:
        'NZUSICON 2027, the 37th Annual Conference of the North Zone Chapter of the Urological Society of India, 22–24 October 2027 at Hyatt Regency, Dehradun, Uttarakhand.',
    alternates: { canonical: '/nzusicon-2027' },
}

const HIGHLIGHTS = [
    { icon: <Mic2 size={18} />, title: 'Plenary Sessions', text: 'Plenary sessions bringing the whole conference together.' },
    { icon: <BookOpenText size={18} />, title: 'Scientific Sessions', text: 'Lectures, debates and free papers.' },
    { icon: <Hand size={18} />, title: 'Interactive Sessions', text: 'Hands-on skill training.' },
    { icon: <Music size={18} />, title: 'Cultural Evenings', text: 'Garhwali and Kumaoni folk.' },
]

const KEY_DATES = [
    { label: 'Conference', value: '22–24 October 2027' },
    { label: 'Abstract submission opens', value: 'To be announced' },
    { label: 'Abstract submission deadline', value: 'To be announced' },
]

const TRAVEL = [
    { icon: <Plane size={18} />, title: 'By air', text: 'Jolly Grant Airport is about 25 km from the city.' },
    { icon: <TrainFront size={18} />, title: 'By rail', text: 'Dehradun Railway Station has a direct rail link to Delhi.' },
    { icon: <Car size={18} />, title: 'By road', text: 'About 250 km by road from Delhi.' },
]

const NEARBY = [
    { place: 'Sahastradhara', km: 15 },
    { place: 'Mussoorie', km: 35 },
    { place: 'Rishikesh', km: 45 },
    { place: 'Haridwar', km: 55 },
]

export default function NZUSICON2027Page() {
    return (
        <main className='w-full bg-fun-blue-50'>
            <ConferenceHero
                label='37th Annual Conference · North Zone Chapter, USI'
                title='NZUSICON'
                accent='2027'
                subtitle='Welcome to Devbhoomi! The 37th Annual Conference of the North Zone Chapter of the Urological Society of India.'
                date='22–24 October 2027'
                location='Hyatt Regency, Dehradun, Uttarakhand'
            />

            <Section>
                <Wrapper className='gap-14! md:gap-16!'>
                    {/* About */}
                    <div className='grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 items-start'>
                        <div>
                            <SectionHeading eyebrow='About the conference'>
                                The Beauty of the Mountains <em className='not-italic text-fun-blue-400'>Awaits</em>
                            </SectionHeading>
                            <div className='flex flex-col gap-3 text-zinc-600 text-sm md:text-base leading-relaxed'>
                                <p>
                                    The North Zone Chapter of the Urological Society of India (NZUSI) invites urologists, residents and
                                    allied professionals to NZUSICON 2027, its 37th Annual Conference, at Hyatt Regency, Dehradun, from
                                    22 to 24 October 2027.
                                </p>
                                <p>
                                    Set in Uttarakhand, Devbhoomi, the conference brings plenary and scientific sessions, hands-on skill
                                    training and cultural evenings together over three days.
                                </p>
                                <p className='text-sm text-fun-blue-700'>
                                    Under the leadership of <strong>Dr. Subhash Yadav</strong>, President, NZUSI, and the Organising
                                    Committee, NZUSICON 2027.
                                </p>
                            </div>
                        </div>

                        {/* Key dates */}
                        <div className='rounded-2xl bg-fun-blue-950 p-6 md:p-7'>
                            <span className='text-[11px] font-semibold tracking-widest uppercase text-fun-blue-400'>Key dates</span>
                            <ul className='mt-3 flex flex-col divide-y divide-white/10'>
                                {KEY_DATES.map((d) => (
                                    <li key={d.label} className='py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1'>
                                        <span className='text-sm text-fun-blue-200/80'>{d.label}</span>
                                        <span className='text-sm font-semibold text-white'>{d.value}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Highlights */}
                    <div>
                        <SectionHeading eyebrow='Programme'>Conference highlights</SectionHeading>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
                            {HIGHLIGHTS.map((h) => (
                                <InfoCard key={h.title} icon={h.icon} title={h.title}>
                                    {h.text}
                                </InfoCard>
                            ))}
                        </div>
                    </div>

                    {/* Venue & travel */}
                    <div>
                        <SectionHeading eyebrow='Venue & travel'>Getting to Dehradun</SectionHeading>
                        <p className='text-sm text-zinc-600 mb-5'>
                            Venue: <strong className='text-fun-blue-950'>Hyatt Regency, Dehradun, Uttarakhand</strong>
                        </p>
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                            {TRAVEL.map((t) => (
                                <InfoCard key={t.title} icon={t.icon} title={t.title}>
                                    {t.text}
                                </InfoCard>
                            ))}
                        </div>
                    </div>

                    {/* Around Dehradun */}
                    <div>
                        <SectionHeading eyebrow='Explore'>Trips from Dehradun</SectionHeading>
                        <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                            {NEARBY.map((n) => (
                                <div key={n.place} className='rounded-2xl bg-white border border-fun-blue-100 shadow-sm p-5 text-center'>
                                    <Mountain size={20} className='mx-auto text-fun-blue-400 mb-2' />
                                    <p className='font-semibold text-fun-blue-950'>{n.place}</p>
                                    <p className='text-xs text-zinc-500 mt-0.5'>approx. {n.km} km by road</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <LinkCard
                            eyebrow='Previous edition'
                            title='NZUSICON 2026 · Amritsar'
                            text='Theme, highlights, the full scientific programme and abstracts of the 36th annual conference.'
                            href='/nzusicon-2026'
                            cta='View NZUSICON 2026'
                        />
                        <LinkCard
                            eyebrow='Calendar'
                            title='Events 2027'
                            text='NZUSICON 2027 and other NZUSI events planned for 2027.'
                            href='/events/2027'
                            cta='View Events 2027'
                        />
                    </div>
                </Wrapper>
            </Section>
        </main>
    )
}
