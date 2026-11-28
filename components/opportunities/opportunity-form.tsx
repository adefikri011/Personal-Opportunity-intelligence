"use client";

import { useActionState, useState } from "react";
import Link from "next/link";

import { FormField } from "@/components/shared/form-field";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  opportunityFundingLabels,
  opportunityFundingTypes,
  opportunityModeLabels,
  opportunityModes,
  opportunityTimeZones,
  opportunityTypeLabels,
  opportunityTypes,
} from "@/lib/opportunities/constants";

import {
  createOpportunity,
  type OpportunityFormState,
} from "@/app/(workspace)/opportunities/actions";

const initialState: OpportunityFormState = {
  fieldErrors: {},
  message: "",
};

const selectClassName =
  "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export function OpportunityForm() {
  const [state, formAction, isPending] = useActionState(
    createOpportunity,
    initialState,
  );
  const [mode, setMode] = useState<(typeof opportunityModes)[number]>("online");
  const [isRolling, setIsRolling] = useState(false);
  const [description, setDescription] = useState("");

  return (
    <form action={formAction} className="space-y-8">
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold">Informasi dasar</h2>
          <p className="mt-1 text-sm text-fg-secondary">
            Informasi inti agar peluang mudah dikenali.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <FormField error={state.fieldErrors.title} id="title" label="Judul">
              <Input
                aria-invalid={Boolean(state.fieldErrors.title)}
                autoComplete="off"
                id="title"
                maxLength={120}
                name="title"
                placeholder="Contoh: Kompetisi Inovasi Nasional"
                required
              />
            </FormField>
          </div>
          <div className="sm:col-span-2">
            <FormField
              error={state.fieldErrors.organizer}
              id="organizer"
              label="Penyelenggara"
            >
              <Input
                aria-invalid={Boolean(state.fieldErrors.organizer)}
                id="organizer"
                maxLength={100}
                name="organizer"
                placeholder="Nama organisasi atau institusi"
                required
              />
            </FormField>
          </div>
          <FormField
            error={state.fieldErrors.type}
            id="type"
            label="Jenis peluang"
          >
            <select
              className={selectClassName}
              defaultValue=""
              id="type"
              name="type"
              required
            >
              <option disabled value="">
                Pilih jenis
              </option>
              {opportunityTypes.map((type) => (
                <option key={type} value={type}>
                  {opportunityTypeLabels[type]}
                </option>
              ))}
            </select>
          </FormField>
          <FormField error={state.fieldErrors.mode} id="mode" label="Mode">
            <select
              className={selectClassName}
              id="mode"
              name="mode"
              onChange={(event) =>
                setMode(event.target.value as (typeof opportunityModes)[number])
              }
              value={mode}
            >
              {opportunityModes.map((item) => (
                <option key={item} value={item}>
                  {opportunityModeLabels[item]}
                </option>
              ))}
            </select>
          </FormField>
          {mode !== "online" ? (
            <div className="sm:col-span-2">
              <FormField
                error={state.fieldErrors.location}
                id="location"
                label="Lokasi"
              >
                <Input
                  aria-invalid={Boolean(state.fieldErrors.location)}
                  id="location"
                  maxLength={160}
                  name="location"
                  placeholder="Kota, negara, atau alamat acara"
                  required
                />
              </FormField>
            </div>
          ) : (
            <input name="location" type="hidden" value="" />
          )}
          <div className="sm:col-span-2">
            <FormField
              error={state.fieldErrors.description}
              helperText={
                description.length > 400
                  ? `${description.length}/5000 karakter`
                  : undefined
              }
              id="description"
              label="Deskripsi"
              optional
            >
              <textarea
                aria-invalid={Boolean(state.fieldErrors.description)}
                className={`${selectClassName} h-auto min-h-24 resize-y py-2`}
                id="description"
                maxLength={5000}
                name="description"
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Jelaskan informasi penting tentang peluang ini"
                value={description}
              />
            </FormField>
          </div>
        </div>
      </section>

      <section className="space-y-4 border-t pt-6">
        <div>
          <h2 className="text-base font-semibold">Tanggal penting</h2>
          <p className="mt-1 text-sm text-fg-secondary">
            Atur deadline pendaftaran dan waktu acara.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {!isRolling ? (
            <div className="sm:col-span-2">
              <FormField
                error={state.fieldErrors.deadlineAt}
                helperText="Tanggal dan waktu ditafsirkan sesuai zona waktu yang dipilih."
                id="deadlineAt"
                label="Deadline pendaftaran"
              >
                <Input
                  aria-invalid={Boolean(state.fieldErrors.deadlineAt)}
                  id="deadlineAt"
                  name="deadlineAt"
                  required
                  type="datetime-local"
                />
              </FormField>
            </div>
          ) : null}
          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input
              checked={isRolling}
              className="size-4 accent-primary"
              name="isRolling"
              onChange={(event) => setIsRolling(event.target.checked)}
              type="checkbox"
              value="true"
            />
            Pendaftaran tanpa deadline tetap
          </label>
          <FormField
            error={state.fieldErrors.eventStart}
            id="eventStart"
            label="Tanggal mulai"
            optional
          >
            <Input id="eventStart" name="eventStart" type="date" />
          </FormField>
          <FormField
            error={state.fieldErrors.eventEnd}
            id="eventEnd"
            label="Tanggal selesai"
            optional
          >
            <Input id="eventEnd" name="eventEnd" type="date" />
          </FormField>
          <div className="sm:col-span-2">
            <FormField
              error={state.fieldErrors.timezone}
              id="timezone"
              label="Zona waktu"
            >
              <select
                className={selectClassName}
                defaultValue="Asia/Jakarta"
                id="timezone"
                name="timezone"
              >
                {opportunityTimeZones.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
        </div>
      </section>

      <section className="space-y-4 border-t pt-6">
        <div>
          <h2 className="text-base font-semibold">Pendaftaran & manfaat</h2>
          <p className="mt-1 text-sm text-fg-secondary">
            Simpan tautan rujukan dan detail pendanaan jika tersedia.
          </p>
        </div>
        <div className="space-y-4">
          <FormField
            error={state.fieldErrors.registrationUrl}
            id="registrationUrl"
            label="Tautan pendaftaran"
            optional
          >
            <Input
              aria-invalid={Boolean(state.fieldErrors.registrationUrl)}
              autoComplete="url"
              id="registrationUrl"
              name="registrationUrl"
              placeholder="https://"
              type="url"
            />
          </FormField>
          <FormField
            error={state.fieldErrors.sourceUrl}
            id="sourceUrl"
            label="Tautan sumber"
            helperText="Tautan resmi tempat informasi peluang ini ditemukan."
          >
            <Input
              aria-invalid={Boolean(state.fieldErrors.sourceUrl)}
              autoComplete="url"
              id="sourceUrl"
              name="sourceUrl"
              placeholder="https://"
              required
              type="url"
            />
          </FormField>
          <fieldset className="space-y-2">
            <legend className="text-[13px] leading-5 font-medium">
              Pendanaan{" "}
              <span className="font-normal text-fg-tertiary">Opsional</span>
            </legend>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {opportunityFundingTypes.map((funding) => (
                <label
                  className="flex items-center gap-2 text-sm"
                  key={funding}
                >
                  <input
                    className="size-4 accent-primary"
                    name="funding"
                    type="radio"
                    value={funding}
                  />
                  {opportunityFundingLabels[funding]}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              error={state.fieldErrors.fundingMin}
              id="fundingMin"
              label="Nilai manfaat minimum (Rp)"
              optional
            >
              <Input
                aria-invalid={Boolean(state.fieldErrors.fundingMin)}
                id="fundingMin"
                min={0}
                name="fundingMin"
                step={1}
                type="number"
              />
            </FormField>
            <FormField
              error={state.fieldErrors.fundingMax}
              id="fundingMax"
              label="Nilai manfaat maksimum (Rp)"
              optional
            >
              <Input
                aria-invalid={Boolean(state.fieldErrors.fundingMax)}
                id="fundingMax"
                min={0}
                name="fundingMax"
                step={1}
                type="number"
              />
            </FormField>
          </div>
          <FormField
            error={state.fieldErrors.eligibility}
            id="eligibility"
            label="Syarat kelayakan"
            optional
          >
            <textarea
              aria-invalid={Boolean(state.fieldErrors.eligibility)}
              className={`${selectClassName} h-auto min-h-20 resize-y py-2`}
              id="eligibility"
              maxLength={3000}
              name="eligibility"
              placeholder="Jurusan, jenjang, atau syarat khusus lainnya"
            />
          </FormField>
        </div>
      </section>

      {state.message ? (
        <p aria-live="polite" className="text-sm text-danger">
          {state.message}
        </p>
      ) : null}
      <div className="flex flex-col-reverse justify-end gap-2 border-t pt-5 sm:flex-row">
        <Link
          className={buttonVariants({ variant: "outline" })}
          href="/opportunities"
        >
          Batal
        </Link>
        <Button disabled={isPending} type="submit">
          {isPending ? "Menyimpan..." : "Simpan peluang"}
        </Button>
      </div>
    </form>
  );
}
