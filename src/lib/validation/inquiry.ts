import { z } from "zod";

export const inquirySchema = z.object({
  inquiryType: z.enum(["package", "destination", "car-rental", "custom"], {
    message: "Please select an inquiry type",
  }),
  itemName: z
    .string()
    .trim()
    .min(2, "Please enter your destination, tour, or preferred vehicle")
    .max(180, "Please keep this under 180 characters"),
  itemSlug: z.string().max(120).optional(),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long")
    .regex(/^[a-zA-Z\s.'-]+$/, "Name should contain only letters and spaces"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone or WhatsApp number")
    .refine(
      (val) => {
        const digits = val.replace(/\D/g, "");
        return digits.length >= 10 && digits.length <= 15;
      },
      { message: "Please enter a valid 10–15 digit phone or WhatsApp number" }
    ),
  country: z.string().trim().min(2).max(80).default("India"),
  state: z
    .string()
    .trim()
    .min(2, "Please select your state")
    .max(80),
  city: z
    .string()
    .trim()
    .min(2, "Please select your city")
    .max(80),
  travelDate: z
    .string()
    .trim()
    .min(1, "Please select a travel date or flexible month")
    .max(40),
  durationDays: z.string().max(40).optional(),
  travelersCount: z
    .string()
    .trim()
    .min(1, "Please select number of travelers")
    .max(40),
  hotelPreference: z
    .enum([
      "Heritage Boutique",
      "Luxury 5-Star",
      "Comfortable 4-Star",
      "Flexible / Advise Me",
    ])
    .optional(),
  preferredVehicle: z.string().max(100).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short note about your trip (at least 10 characters)")
    .max(2000, "Message must be under 2000 characters"),
});

export type InquiryFormValues = z.input<typeof inquirySchema>;
