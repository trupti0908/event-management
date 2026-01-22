import { DescriptionGenerator } from "@/components/admin/description-generator";
import { Gem } from "lucide-react";

export default function GenerateDescriptionPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12">
      <div className="flex flex-col items-center text-center mb-10">
        <Gem className="h-12 w-12 text-accent mb-4" />
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          AI Event Description Generator
        </h1>
        <p className="text-muted-foreground mt-2 text-lg max-w-2xl">
          Craft the perfect event description in seconds. Just provide a few details and let our AI do the creative work for you.
        </p>
      </div>
      <DescriptionGenerator />
    </div>
  );
}
