"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  Loader2,
  MessageCircle,
  Send,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { CalendarPicker } from "@/components/ui/calendar-picker";
import { CustomSelect, type SelectOption } from "@/components/ui/custom-select";
import { LocationPicker } from "@/components/ui/location-picker";
import { submitInquiryClient } from "@/lib/api/services";
import { cn, getWhatsAppInquiryUrl } from "@/lib/utils";
import { inquirySchema, type InquiryFormValues } from "@/lib/validation/inquiry";
import type { InquiryResponse, InquiryType } from "@/types/travel";

interface InquiryFormProps {
  defaultType?: InquiryType;
  defaultItemSlug?: string;
  defaultItemName?: string;
  compact?: boolean;
  className?: string;
}

const inputBaseClasses =
  "w-full rounded-2xl border px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-all duration-200 focus:outline-none";

function getInputClasses(hasError?: boolean) {
  return cn(
    inputBaseClasses,
    hasError
      ? "border-red-400 bg-red-50/30 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(220,38,38,0.08)]"
      : "border-line bg-ivory/60 hover:border-sand-deep hover:bg-white focus:border-terracotta focus:bg-white focus:shadow-[0_0_0_3px_rgba(184,81,42,0.1)]"
  );
}

const labelClasses =
  "block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft mb-1.5 whitespace-nowrap truncate";

const INQUIRY_TYPE_OPTIONS: SelectOption[] = [
  {
    value: "package",
    label: "Tour Package",
    description: "Custom multi-city private itinerary",
  },
  {
    value: "destination",
    label: "Destination Guide",
    description: "Explore a specific city or region",
  },
  {
    value: "car-rental",
    label: "Chauffeur Car Rental",
    description: "Owned fleet with private driver",
  },
  {
    value: "custom",
    label: "Custom India Journey",
    description: "Tailored from scratch across India",
  },
];

const TRAVELER_OPTIONS: SelectOption[] = [
  { value: "Solo (1 Traveler)", label: "Solo (1 Traveler)" },
  { value: "2 Travelers", label: "2 Travelers (Couple)" },
  { value: "3 – 5 Travelers", label: "3 – 5 Travelers (Family)" },
  { value: "6 – 12 Travelers", label: "6 – 12 Travelers (Small Group)" },
  { value: "13+ Travelers", label: "13+ Travelers (Large Group / Coach)" },
];

const DURATION_OPTIONS: SelectOption[] = [
  { value: "1 – 3 Days", label: "1 – 3 Days" },
  { value: "4 – 6 Days", label: "4 – 6 Days" },
  { value: "7 – 10 Days", label: "7 – 10 Days" },
  { value: "11 – 15 Days", label: "11 – 15 Days" },
  { value: "16+ Days", label: "16+ Days" },
];

const HOTEL_OPTIONS: SelectOption[] = [
  { value: "Flexible / Advise Me", label: "Flexible / Advise Me" },
  { value: "Heritage Boutique", label: "Heritage Havelis & Boutique" },
  { value: "Luxury 5-Star", label: "Luxury 5-Star & Palaces" },
  { value: "Comfortable 4-Star", label: "Comfortable 4-Star Stays" },
];

const VEHICLE_OPTIONS: SelectOption[] = [
  { value: "Toyota Etios / Executive Sedan", label: "Toyota Etios / Sedan", description: "1–3 passengers" },
  { value: "Toyota Innova Crysta", label: "Toyota Innova Crysta", description: "1–5 passengers" },
  { value: "Toyota Innova Hycross Hybrid", label: "Innova Hycross Hybrid", description: "1–5 passengers" },
  { value: "Force Urbania Luxury Van", label: "Force Urbania Van", description: "6–12 passengers" },
  { value: "Maharaja Tempo Traveller", label: "Tempo Traveller (1x1)", description: "9–16 passengers" },
  { value: "Volvo / Deluxe Coach", label: "Deluxe / Volvo Coach", description: "18–42 passengers" },
];

export function InquiryForm({
  defaultType = "custom",
  defaultItemSlug,
  defaultItemName,
  compact = false,
  className,
}: InquiryFormProps) {
  const [confirmation, setConfirmation] = useState<InquiryResponse | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      inquiryType: defaultType,
      itemSlug: defaultItemSlug,
      itemName: defaultItemName ?? "",
      fullName: "",
      email: "",
      phone: "",
      country: "India",
      state: "",
      city: "",
      travelDate: "",
      durationDays: "7 – 10 Days",
      travelersCount: "2 Travelers",
      hotelPreference: "Flexible / Advise Me",
      preferredVehicle: "Toyota Innova Crysta",
      message: defaultItemName
        ? `I am interested in "${defaultItemName}". Please share a custom private itinerary proposal for my dates.`
        : "",
    },
  });

  const activeType = useWatch({ control, name: "inquiryType" });
  const currentItemName = useWatch({ control, name: "itemName" });
  const stateVal = useWatch({ control, name: "state" }) ?? "";
  const cityVal = useWatch({ control, name: "city" }) ?? "";

  const onSubmit = async (values: InquiryFormValues) => {
    setServerError(null);
    try {
      const response = await submitInquiryClient({
        ...values,
        country: "India",
      });
      setConfirmation(response);
      reset();
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Unable to send your inquiry right now. Please try again shortly."
      );
    }
  };

  if (confirmation) {
    const waText = `Hi SafarVeda, my inquiry reference is ${confirmation.referenceId}. I'd love to discuss my custom India trip.`;
    return (
      <div
        className={cn(
          "rounded-3xl bg-white border border-peacock/20 p-6 sm:p-8 text-center space-y-4 shadow-sm",
          className
        )}
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-peacock/10 text-peacock">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-peacock">
            Inquiry Received · Ref #{confirmation.referenceId}
          </p>
          <h3 className="font-serif text-3xl font-medium text-ink">
            Thank you, {confirmation.data.fullName}
          </h3>
          <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
            {confirmation.message}
          </p>
        </div>
        <p className="inline-flex rounded-full bg-sand px-4 py-1.5 text-xs font-medium text-ink-soft">
          Expected reply: {confirmation.estimatedResponseWindow}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={getWhatsAppInquiryUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-peacock px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-peacock-dark transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setConfirmation(null)}
          >
            Send Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn("space-y-5", className)}
    >
      {/* Hidden country field — always India by default */}
      <input type="hidden" {...register("country")} value="India" />

      {/* Inquiry Context Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <div>
          <label htmlFor="inquiryType" className={labelClasses}>
            Inquiry Type *
          </label>
          <Controller
            name="inquiryType"
            control={control}
            render={({ field }) => (
              <CustomSelect
                id="inquiryType"
                value={field.value}
                onChange={field.onChange}
                options={INQUIRY_TYPE_OPTIONS}
                invalid={Boolean(errors.inquiryType)}
                leadingIcon={<Compass className="h-4 w-4" />}
              />
            )}
          />
          {errors.inquiryType && (
            <p role="alert" className="mt-1 text-xs text-red-700">
              {errors.inquiryType.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="itemName" className={labelClasses}>
            {activeType === "car-rental" ? "Preferred Vehicle *" : "Destination / Tour *"}
          </label>
          <input
            id="itemName"
            type="text"
            placeholder={
              activeType === "car-rental"
                ? "e.g., Toyota Innova Crysta"
                : "e.g., Jaipur, Rajasthan"
            }
            {...register("itemName")}
            className={getInputClasses(Boolean(errors.itemName))}
          />
          {errors.itemName ? (
            <p role="alert" className="mt-1 text-xs text-red-700">
              {errors.itemName.message}
            </p>
          ) : (
            currentItemName && (
              <p className="mt-1.5 text-[11px] text-peacock font-medium leading-snug">
                Tailored proposal sent privately — no online pricing
              </p>
            )
          )}
        </div>
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <div>
          <label htmlFor="fullName" className={labelClasses}>
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Your full name"
            autoComplete="name"
            {...register("fullName")}
            className={getInputClasses(Boolean(errors.fullName))}
          />
          {errors.fullName && (
            <p role="alert" className="mt-1 text-xs text-red-700">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClasses}>
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            {...register("email")}
            className={getInputClasses(Boolean(errors.email))}
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-xs text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="phone" className={labelClasses}>
          Phone / WhatsApp *
        </label>
        <input
          id="phone"
          type="tel"
          placeholder="+91 98290 00000"
          autoComplete="tel"
          {...register("phone")}
          className={getInputClasses(Boolean(errors.phone))}
        />
        {errors.phone && (
          <p role="alert" className="mt-1 text-xs text-red-700">
            {errors.phone.message}
          </p>
        )}
      </div>

      {/* India-only State → City Selector powered by country-state-city */}
      <LocationPicker
        state={stateVal}
        city={cityVal}
        onStateChange={(val) =>
          setValue("state", val, { shouldValidate: true, shouldTouch: true })
        }
        onCityChange={(val) =>
          setValue("city", val, { shouldValidate: true, shouldTouch: true })
        }
        stateError={errors.state?.message}
        cityError={errors.city?.message}
      />

      {/* Custom Calendar Picker + Travelers + Duration */}
      <div
        className={cn(
          "grid gap-4 items-start",
          compact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-3"
        )}
      >
        <div>
          <label htmlFor="travelDate" className={labelClasses}>
            Travel Date / Month *
          </label>
          <Controller
            name="travelDate"
            control={control}
            render={({ field }) => (
              <CalendarPicker
                id="travelDate"
                value={field.value ?? ""}
                onChange={(val) => {
                  field.onChange(val);
                  field.onBlur();
                }}
                placeholder="Select date or month"
                defaultMode="date"
                allowModeSwitch
                invalid={Boolean(errors.travelDate)}
              />
            )}
          />
          {errors.travelDate && (
            <p role="alert" className="mt-1 text-xs text-red-700">
              {errors.travelDate.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="travelersCount" className={labelClasses}>
            Travelers *
          </label>
          <Controller
            name="travelersCount"
            control={control}
            render={({ field }) => (
              <CustomSelect
                id="travelersCount"
                value={field.value}
                onChange={field.onChange}
                options={TRAVELER_OPTIONS}
                invalid={Boolean(errors.travelersCount)}
                leadingIcon={<Users className="h-4 w-4" />}
              />
            )}
          />
          {errors.travelersCount && (
            <p role="alert" className="mt-1 text-xs text-red-700">
              {errors.travelersCount.message}
            </p>
          )}
        </div>

        {!compact && (
          <div>
            <label htmlFor="durationDays" className={labelClasses}>
              Preferred Duration
            </label>
            <Controller
              name="durationDays"
              control={control}
              render={({ field }) => (
                <CustomSelect
                  id="durationDays"
                  value={field.value ?? "7 – 10 Days"}
                  onChange={field.onChange}
                  options={DURATION_OPTIONS}
                  leadingIcon={<Clock className="h-4 w-4" />}
                />
              )}
            />
          </div>
        )}
      </div>

      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          {activeType !== "car-rental" && (
            <div>
              <label htmlFor="hotelPreference" className={labelClasses}>
                Stay Preference
              </label>
              <Controller
                name="hotelPreference"
                control={control}
                render={({ field }) => (
                  <CustomSelect
                    id="hotelPreference"
                    value={field.value ?? "Flexible / Advise Me"}
                    onChange={field.onChange}
                    options={HOTEL_OPTIONS}
                    leadingIcon={<Building className="h-4 w-4" />}
                  />
                )}
              />
            </div>
          )}

          <div>
            <label htmlFor="preferredVehicle" className={labelClasses}>
              Chauffeur Vehicle
            </label>
            <Controller
              name="preferredVehicle"
              control={control}
              render={({ field }) => (
                <CustomSelect
                  id="preferredVehicle"
                  value={field.value ?? "Toyota Innova Crysta"}
                  onChange={field.onChange}
                  options={VEHICLE_OPTIONS}
                  leadingIcon={<Car className="h-4 w-4" />}
                />
              )}
            />
          </div>
        </div>
      )}

      <div>
        <label htmlFor="message" className={labelClasses}>
          Your Travel Vision &amp; Interests *
        </label>
        <textarea
          id="message"
          rows={compact ? 3 : 4}
          placeholder="Tell us the cities, experiences, pickup/drop needs, or special occasions you have in mind..."
          {...register("message")}
          className={cn(getInputClasses(Boolean(errors.message)), "resize-y")}
        />
        {errors.message && (
          <p role="alert" className="mt-1 text-xs text-red-700">
            {errors.message.message}
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
        >
          {serverError}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-xs text-muted">
          No credit card required · Personal reply within 4–12 hours.
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Inquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Request Custom Proposal
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
