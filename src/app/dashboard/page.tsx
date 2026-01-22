import Image from "next/image";
import Link from "next/link";
import { eventCategories } from "@/lib/events";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export default function DashboardPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero");

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[50vh] w-full text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-headline text-5xl md:text-7xl font-bold drop-shadow-lg">
            Plan Your Perfect Event
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            From intimate gatherings to grand celebrations, we bring your vision to life.
          </p>
        </div>
      </section>

      {/* Event Categories Section */}
      <section id="events" className="container mx-auto py-16">
        <h2 className="mb-12 text-center font-headline text-4xl font-semibold">
          Our Services
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {eventCategories.map((category) => (
            <Link href={`/dashboard/events/${category.slug}`} key={category.id}>
              <Card className="group h-full transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2 flex flex-col">
                <CardHeader className="items-center text-center">
                    <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                        <category.icon className="h-10 w-10" />
                    </div>
                  <CardTitle className="font-headline text-xl">{category.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground flex-grow">
                  <p className="text-sm line-clamp-3">
                    {category.description}
                  </p>
                </CardContent>
                <div className="p-4 pt-0 text-center">
                    <Button variant="ghost" className="text-primary group-hover:underline">
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* About Us and Contact Section */}
      <section className="bg-secondary/50 py-16">
        <div className="container mx-auto grid gap-16 md:grid-cols-2">
            <div>
              <h2 className="mb-4 text-center font-headline text-3xl font-semibold md:text-left">
                About Eventastic
              </h2>
              <p className="text-muted-foreground">
                Eventastic is a premier event management company dedicated to creating unforgettable experiences. With years of expertise, a creative-driven team, and a passion for perfection, we handle every detail of your event, ensuring it's a seamless and memorable occasion. Our commitment is to turn your dreams into reality, one celebration at a time.
              </p>
            </div>
            <div>
                <h2 className="mb-4 text-center font-headline text-3xl font-semibold md:text-left">
                    Contact Us
                </h2>
                <div className="space-y-4 text-muted-foreground">
                    <div className="flex items-center gap-4">
                        <MapPin className="h-5 w-5 text-primary" />
                        <span>123 Celebration Lane, Event City, 12345</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Phone className="h-5 w-5 text-primary" />
                        <span>+1 (234) 567-890</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Mail className="h-5 w-5 text-primary" />
                        <span>contact@eventastic.com</span>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
