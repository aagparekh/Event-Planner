import BookEvent from "@/components/BookEvent"
import EventCard from "@/components/EventCard"
import { IEvent } from "@/database"
import { getSimiliarEventsBySlug } from "@/lib/actions/event.actions"
import { cacheLife } from "next/cache"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Suspense } from "react"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL


const EventDetailItem = ({ icons, alt, label }: { icons: string, alt: string, label: string }) => (

    <div className="flex-row-gap-2 text-center">
        <Image src={icons} alt={alt} width={17} height={17}></Image>
        <p className="text-base">{label}</p>
    </div>

)

const EventAgenda = ({ agendaItems }: { agendaItems: string[] }) => (
    <div className="agenda">
        <h2>Agenda</h2>
        <ul>
            {agendaItems.map((item) => (
                <li key={item} className="text-base">{item}</li>

            ))}
        </ul>
    </div>
)

const EventTag = ({ tags }: { tags: string[] }) => (
    <div className="flex flex-row gap-2 flex-wrap">
        {tags.map((tag) => (
            <div key={tag} className="pill">{tag}</div>
        ))}

    </div>

)
const EventDetailsPage = ({ params }: { params: Promise<{ slug: string }> }) => (
    <Suspense fallback={<p className="text-base">Loading event...</p>}>
        <EventDetailsContent params={params} />
    </Suspense>
)

const EventDetailsContent = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params
    return <CachedEventDetails slug={slug} />
}

const CachedEventDetails = async ({ slug }: { slug: string }) => {
    'use cache'
    cacheLife('hours')
    const request = await fetch(`${BASE_URL}/api/events/${slug}`, { next: { revalidate: 60 } })
    const { event: { _id, description, image, date, time, title, location, mode, organizer, agenda, audience, tags, overview } } = await request.json()

    if (!description) return notFound();

    const bookings = 10;

    const similiarEvents: IEvent[] = await getSimiliarEventsBySlug(slug);

    return (
        <section id="event">
            <div className="header">
                <h1>Event Description</h1>
                <p>{description}</p>
            </div>

            <div className="details">
                {/* {Left side} */}

                <div className="content">
                    <Image src={image} alt={title} width={800} height={800} className="banner" />
                    <section className="flex-col-gap-2">
                        <h2>Overview</h2>
                        <p className="text-base">{overview}</p>
                    </section>

                    <section className="flex-col-gap-2">
                        <h2>Event Details</h2>
                        <EventDetailItem icons="/icons/calendar.svg" alt="date" label={date}></EventDetailItem>
                        <EventDetailItem icons="/icons/clock.svg" alt="clock" label={time}></EventDetailItem>
                        <EventDetailItem icons="/icons/pin.svg" alt="pin" label={location}></EventDetailItem>
                        <EventDetailItem icons="/icons/mode.svg" alt="mode" label={mode}></EventDetailItem>
                        <EventDetailItem icons="/icons/audience.svg" alt="audience" label={audience}></EventDetailItem>
                    </section>

                    <EventAgenda agendaItems={agenda} />

                    <section className="flex-col-gap-2">
                        <h2>Organizer</h2>
                        <p className="text-base">{organizer}</p>

                    </section>

                    <EventTag tags={tags} />

                </div>



                {/* {Right side} */}
                <aside className="booking">
                    {/* <p className="text-lg font-semibold">Book The Event Now</p>
                     */}
                    <div className="signup-card">
                        <h2>Book Your Spot Now!</h2>
                        {bookings > 0 ? (
                            <p className="text-sm"> Join {bookings} others who have already signed up!</p>
                        ) : (
                            <p className="text-sm">Be the first one to join! </p>
                        )}
                        <BookEvent eventId={_id} slug={slug} />
                    </div>
                </aside>
            </div>
            <div className="flex w-full flex-col gap-4 pt-20">
                <h2>Similiar Events</h2>
                <div className="events">
                    {similiarEvents.length > 0 && similiarEvents.map((similiarEvent: IEvent) => (
                        <EventCard
                            key={similiarEvent.title}
                            {...similiarEvent}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}

export default EventDetailsPage