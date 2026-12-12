import type { Metadata } from 'next'
import NZUSICONBanner from '@/components/banner'
import EventsSection from '@/components/events'
import { EVENTS_2027 } from '@/constant/events'

export const metadata: Metadata = {
    title: 'Events 2027 | NZUSI',
    description: 'NZUSI events in 2027, including NZUSICON 2027 in Dehradun on 22–24 October 2027.',
    alternates: { canonical: '/events/2027' },
}

export default function Events2027Page() {
    return (
        <main className='w-full'>
            <NZUSICONBanner variant="hero" bgImage="/images/hero/hero-bg.jpg" />
            <EventsSection events={EVENTS_2027} year={2027} />
        </main>
    )
}
