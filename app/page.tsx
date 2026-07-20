import EventCard from "@/components/EventCard"
import ExploreBtn from "@/components/ExploreBtn"
import { IEvent } from "@/database";
import { cacheLife } from "next/cache";
// import { events } from "@/lib/constants"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

// const events = [
//   { image: '/images/event1.png', title: "Event 1" },
//   { image: '/images/event2.png', title: "Event 2" },
//   { image: '/images/event3.png', title: "Event 3" },
//   { image: '/images/event4.png', title: "Event 4" },
//   { image: '/images/event5.png', title: "Event 5" },

// ]
const page = async () => {
  'use cache';
  cacheLife('hours')
  const response = await fetch(`${BASE_URL}/api/events`);

  const { events } = await response.json();

  return (
    <section>
      <h1 className="text-center">The Hub for Every Dev <br /> Event That You Needs</h1>
      <p className="text-center mt-5">Hackathons, Workshops, Conferences, and more...</p>

      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events list-none">
          {events && events.length > 0 && events.map((event: IEvent) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>

          ))}

        </ul>


      </div>
    </section>

  )
}

export default page