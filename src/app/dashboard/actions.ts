"use server";

import { z } from "zod";

const bookingSchema = z.object({
  slug: z.string(),
  eventDate: z.date(),
  location: z.string().min(1, "Location is required."),
  guests: z.coerce.number().min(1, "Number of guests must be at least 1."),
  specialRequirements: z.string().optional(),
});

export async function bookEvent(prevState: any, formData: FormData) {
  const validatedFields = bookingSchema.safeParse({
    slug: formData.get("slug"),
    eventDate: new Date(formData.get("eventDate") as string),
    location: formData.get("location"),
    guests: formData.get("guests"),
    specialRequirements: formData.get("specialRequirements"),
  });

  if (!validatedFields.success) {
    return {
      message: "Invalid form data.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  // Simulate API call and database operation
  await new Promise(res => setTimeout(res, 1000));
  
  console.log("New booking received:", validatedFields.data);

  const orderId = `EVT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  return { message: "success", orderId };
}
