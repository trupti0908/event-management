import { notFound } from "next/navigation";
import { eventCategories } from "@/lib/events";
import { BookingForm } from "@/components/booking-form";

export default function BookingPage({ params }: { params: { slug: string } }) {
  const event = eventCategories.find((e) => e.slug === params.slug);

  if (!event) {
    notFound();
  }
  
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(event.price);


  return (
    <div className="container mx-auto max-w-3xl py-12">
      <div className="text-center mb-10">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Book Your Event</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          You're booking the <span className="font-semibold text-primary">{event.name}</span> package.
        </p>
         <p className="text-muted-foreground mt-1">
          Package Price: <span className="font-semibold text-primary">{formattedPrice}</span>
        </p>
      </div>
      <BookingForm event={event} />
    </div>
  );
}
