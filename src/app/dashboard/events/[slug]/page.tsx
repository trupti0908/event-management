import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eventCategories } from "@/lib/events";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function EventDetailPage({ params }: { params: { slug: string } }) {
  const event = eventCategories.find((e) => e.slug === params.slug);

  if (!event) {
    notFound();
  }

  const eventImages = PlaceHolderImages.filter((img) =>
    event.imageIds.includes(img.id)
  );
  
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(event.price);

  return (
    <div className="container mx-auto max-w-6xl py-12">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <Carousel className="w-full">
            <CarouselContent>
              {eventImages.map((image, index) => (
                <CarouselItem key={index}>
                  <Card>
                    <CardContent className="relative aspect-video p-0">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover rounded-lg"
                        data-ai-hint={image.imageHint}
                      />
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
        <div className="flex flex-col space-y-6">
          <Badge variant="secondary" className="w-fit">{event.name.split(' ')[0]} Event</Badge>
          <h1 className="font-headline text-4xl md:text-5xl font-bold">{event.name}</h1>
          <p className="text-muted-foreground text-lg">{event.description}</p>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Default Package Price</p>
            <p className="text-4xl font-bold text-primary">{formattedPrice}</p>
          </div>
          <div className="pt-4">
            <Link href={`/dashboard/book/${event.slug}`}>
              <Button size="lg" className="w-full md:w-auto">
                Book This Event
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
