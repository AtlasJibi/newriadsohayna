import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const reservationSchema = z.object({
  full_name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(4).max(40),
  arrival: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  departure: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  guests: z.number().int().min(1).max(10),
  nights: z.number().int().min(1).max(365),
  nightly_rate: z.number().min(0),
  total_price: z.number().min(0),
  message: z.string().trim().max(2000).optional().nullable(),
});

export const submitReservation = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => reservationSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: inserted, error } = await supabaseAdmin
      .from("reservations")
      .insert({
        full_name: data.full_name,
        email: data.email,
        phone: data.phone,
        arrival: data.arrival,
        departure: data.departure,
        guests: data.guests,
        nights: data.nights,
        nightly_rate: data.nightly_rate,
        total_price: data.total_price,
        message: data.message ?? null,
      })
      .select("id")
      .single();

    if (error) {
      console.error("[reservations] insert failed", error);
      throw new Error("Impossible d'enregistrer la réservation.");
    }

    return { ok: true, id: inserted.id };
  });
