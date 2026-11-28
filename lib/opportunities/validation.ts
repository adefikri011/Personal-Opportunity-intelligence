import { z } from "zod";

import {
  opportunityFundingTypes,
  opportunityModes,
  opportunityTypes,
} from "@/lib/opportunities/constants";

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value
  );
}

function isValidTimeZone(value: string) {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: value });
    return true;
  } catch (error) {
    if (error instanceof RangeError) return false;
    throw error;
  }
}

function isHttpUrl(value: string) {
  try {
    const protocol = new URL(value).protocol;
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

const dateField = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || isValidDate(value),
    "Tanggal tidak valid.",
  );

const urlField = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || isHttpUrl(value),
    "Masukkan URL http atau https yang valid.",
  );

const fundingAmountField = z
  .string()
  .trim()
  .refine(
    (value) =>
      value === "" ||
      (/^\d+$/.test(value) &&
        Number(value) <= 99_999_999_999_999 &&
        Number.isSafeInteger(Number(value))),
    "Masukkan nominal bulat yang valid.",
  )
  .transform((value) => (value === "" ? null : Number(value)));

export const createOpportunitySchema = z
  .object({
    title: z.string().trim().min(3, "Judul minimal 3 karakter.").max(120),
    organizer: z
      .string()
      .trim()
      .min(2, "Penyelenggara minimal 2 karakter.")
      .max(100),
    type: z.enum(opportunityTypes),
    mode: z.enum(opportunityModes),
    location: z.string().trim().max(160),
    description: z
      .string()
      .trim()
      .max(5000, "Deskripsi maksimal 5000 karakter."),
    deadlineAt: z.string().trim(),
    isRolling: z.boolean(),
    eventStart: dateField,
    eventEnd: dateField,
    timezone: z
      .string()
      .trim()
      .refine(isValidTimeZone, "Pilih zona waktu yang valid."),
    registrationUrl: urlField,
    sourceUrl: z
      .string()
      .trim()
      .min(1, "Tautan sumber wajib diisi.")
      .refine(isHttpUrl, "Masukkan URL http atau https yang valid."),
    funding: z.enum([...opportunityFundingTypes, ""]),
    fundingMin: fundingAmountField,
    fundingMax: fundingAmountField,
    eligibility: z.string().trim().max(3000, "Syarat maksimal 3000 karakter."),
  })
  .superRefine((values, context) => {
    if (values.mode !== "online" && !values.location) {
      context.addIssue({
        code: "custom",
        path: ["location"],
        message: "Lokasi wajib diisi untuk acara tatap muka atau hybrid.",
      });
    }

    if (!values.isRolling && !values.deadlineAt) {
      context.addIssue({
        code: "custom",
        path: ["deadlineAt"],
        message: "Isi deadline atau aktifkan tanpa deadline.",
      });
    }

    if (
      values.eventStart &&
      values.eventEnd &&
      values.eventEnd < values.eventStart
    ) {
      context.addIssue({
        code: "custom",
        path: ["eventEnd"],
        message: "Tanggal selesai harus sama atau setelah tanggal mulai.",
      });
    }

    if (
      values.fundingMin !== null &&
      values.fundingMax !== null &&
      values.fundingMax < values.fundingMin
    ) {
      context.addIssue({
        code: "custom",
        path: ["fundingMax"],
        message:
          "Nilai maksimum harus sama atau lebih besar dari nilai minimum.",
      });
    }
  });

export type CreateOpportunityInput = z.infer<typeof createOpportunitySchema>;
