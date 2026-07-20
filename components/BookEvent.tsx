'use client';

import { createBooking } from "@/lib/actions/booking.actions";
import posthog from "posthog-js";
import { useState } from "react";


const BookEvent = ({ eventId, slug }: { eventId: string; slug: string }) => {


    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const { success } = await createBooking({ eventId, slug, email });

        if (success) {
            setSubmitted(true);
            posthog.capture('book_event', { eventId, slug, email });
        }
        else {
            console.error("Booking creation failed");
            posthog.captureException("Booking creation failed");
        }
    }

    return (
        <div id="book-event">
            {submitted ? (
                <div>
                    <p className="text-sm">Thanks for Joining!</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            placeholder="Your email address"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="button-submit">Book Event</button>
                </form>
            )
            }
        </div>

    )
}

export default BookEvent