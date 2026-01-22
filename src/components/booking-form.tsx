"use client";

import { useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarIcon, Loader2 } from "lucide-react";
import { format } from "date-fns";

import { bookEvent } from "@/app/dashboard/actions";
import type { EventCategory } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

const bookingFormSchema = z.object({
  eventDate: z.date({ required_error: "An event date is required." }),
  location: z.string().min(3, "Location must be at least 3 characters."),
  guests: z.coerce
    .number()
    .min(1, "There must be at least 1 guest."),
  specialRequirements: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting Order...
        </>
      ) : (
        "Confirm & Book Event"
      )}
    </Button>
  );
}

export function BookingForm({ event }: { event: EventCategory }) {
  const { toast } = useToast();
  const [state, formAction] = useFormState(bookEvent, null);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      guests: 1,
    }
  });

  const selectedDate = watch("eventDate");

  useEffect(() => {
    if (state?.message === "success") {
      toast({
        title: "Booking Confirmed!",
        description: `Your order ID is ${state.orderId}. We will contact you shortly.`,
      });
    } else if (state?.message === "error") {
      toast({
        variant: "destructive",
        title: "Booking Failed",
        description: "Something went wrong. Please try again.",
      });
    }
  }, [state, toast]);

  if (state?.message === "success") {
    return (
        <Card className="text-center">
            <CardHeader>
                <h2 className="text-2xl font-semibold font-headline">Thank you for your booking!</h2>
            </CardHeader>
            <CardContent>
                <p>Your event booking has been successfully submitted.</p>
                <p className="mt-2 font-semibold text-primary">Order ID: {state.orderId}</p>
                <p className="mt-4 text-sm text-muted-foreground">Our team will review your request and get in touch with you within 24 hours to finalize the details.</p>
            </CardContent>
             <CardFooter>
                 <Button asChild className="w-full">
                    <a href="/dashboard">Back to Dashboard</a>
                </Button>
            </CardFooter>
        </Card>
    );
  }

  return (
    <form action={formAction} className="space-y-8">
      <input type="hidden" name="slug" value={event.slug} />

      <div className="space-y-2">
        <Label htmlFor="eventDate">Event Date</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "w-full justify-start text-left font-normal",
                !selectedDate && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => setValue("eventDate", date as Date)}
              initialFocus
              disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
            />
          </PopoverContent>
        </Popover>
        <input type="hidden" {...register("eventDate")} name="eventDate" value={selectedDate?.toISOString()} />
        {errors.eventDate && <p className="text-sm text-destructive">{errors.eventDate.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Event Location</Label>
        <Input
          id="location"
          placeholder="e.g., Grand Ballroom, City Center"
          {...register("location")}
          name="location"
        />
        {errors.location && <p className="text-sm text-destructive">{errors.location.message}</p>}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="guests">Number of Guests</Label>
        <Input
          id="guests"
          type="number"
          min="1"
          placeholder="e.g., 50"
          {...register("guests")}
          name="guests"
        />
        {errors.guests && <p className="text-sm text-destructive">{errors.guests.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="specialRequirements">Special Requirements (optional)</Label>
        <Textarea
          id="specialRequirements"
          placeholder="e.g., specific dietary needs, accessibility requirements, preferred color scheme"
          {...register("specialRequirements")}
          name="specialRequirements"
        />
        {errors.specialRequirements && <p className="text-sm text-destructive">{errors.specialRequirements.message}</p>}
      </div>
      
      <SubmitButton />
    </form>
  );
}
