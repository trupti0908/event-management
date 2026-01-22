"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { generateEventDescription, type GenerateEventDescriptionInput } from "@/ai/flows/generate-event-description";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const generatorSchema = z.object({
  eventType: z.string().min(1, "Event type is required"),
  theme: z.string().optional(),
  specialRequests: z.string().optional(),
  additionalDetails: z.string().optional(),
});

type GeneratorFormData = z.infer<typeof generatorSchema>;

export function DescriptionGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedDescription, setGeneratedDescription] = useState("");
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
  } = useForm<GeneratorFormData>({
    resolver: zodResolver(generatorSchema),
  });

  const onSubmit = async (data: GeneratorFormData) => {
    setIsLoading(true);
    setGeneratedDescription("");
    try {
      const result = await generateEventDescription(data as GenerateEventDescriptionInput);
      setGeneratedDescription(result.description);
    } catch (error) {
      console.error("Failed to generate description:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate a description. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedDescription);
    toast({
      title: "Copied to Clipboard",
      description: "The generated description has been copied.",
    });
  };

  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardHeader>
          <CardTitle>Event Details</CardTitle>
          <CardDescription>
            Provide the details for the event you want to describe.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="eventType">Event Type</Label>
               <Controller
                name="eventType"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger id="eventType">
                      <SelectValue placeholder="Select an event type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Birthday">Birthday</SelectItem>
                      <SelectItem value="Wedding">Wedding</SelectItem>
                      <SelectItem value="Corporate">Corporate Event</SelectItem>
                      <SelectItem value="Holiday Party">Holiday Party</SelectItem>
                      <SelectItem value="Conference">Conference</SelectItem>
                      <SelectItem value="Baby Shower">Baby Shower</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.eventType && (
                <p className="text-sm text-destructive">{errors.eventType.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="theme">Theme (optional)</Label>
              <Input
                id="theme"
                placeholder="e.g., Rustic, Elegant, Modern, 80s"
                {...register("theme")}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="specialRequests">Special Requests (optional)</Label>
            <Textarea
              id="specialRequests"
              placeholder="e.g., Surprise performance, specific color palette"
              {...register("specialRequests")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="additionalDetails">Additional Details (optional)</Label>
            <Textarea
              id="additionalDetails"
              placeholder="e.g., Target audience is young professionals, outdoor venue"
              {...register("additionalDetails")}
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Generate Description
          </Button>
        </CardFooter>
      </form>

      {(isLoading || generatedDescription) && (
        <div className="p-6 pt-0">
            <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-2 font-headline">Generated Description</h3>
                {isLoading ? (
                    <div className="space-y-3">
                        <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                        <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                        <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                    </div>
                ) : (
                    <div className="relative">
                        <Textarea
                            readOnly
                            value={generatedDescription}
                            className="min-h-[150px] bg-secondary/50"
                        />
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute top-2 right-2 h-7 w-7"
                            onClick={handleCopy}
                        >
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                )}
            </div>
        </div>
      )}
    </Card>
  );
}
