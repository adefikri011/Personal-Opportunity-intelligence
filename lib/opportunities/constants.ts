export const opportunityTypes = [
  "competition",
  "scholarship",
  "internship",
  "hackathon",
  "conference",
  "exchange",
  "volunteering",
  "fellowship",
  "training",
  "research",
  "other",
] as const;

export const opportunityModes = ["online", "onsite", "hybrid"] as const;

export const opportunityFundingTypes = ["full", "partial", "none"] as const;

export const opportunityRecordStatuses = [
  "pending_review",
  "published",
  "closed",
  "archived",
  "rejected",
] as const;

export const opportunityCreators = ["system", "user"] as const;

export const userOpportunityStatuses = [
  "saved",
  "preparing",
  "applied",
  "in_review",
  "accepted",
  "rejected",
  "withdrawn",
  "missed",
] as const;

export const opportunityStatusLabels = {
  saved: "Tersimpan",
  preparing: "Menyiapkan",
  applied: "Sudah daftar",
  in_review: "Dalam seleksi",
  accepted: "Diterima",
  rejected: "Tidak lolos",
  withdrawn: "Dibatalkan",
  missed: "Terlewat",
} as const;

export const opportunityTypeLabels = {
  competition: "Kompetisi",
  scholarship: "Beasiswa",
  internship: "Magang",
  hackathon: "Hackathon",
  conference: "Konferensi",
  exchange: "Pertukaran",
  volunteering: "Sukarelawan",
  fellowship: "Fellowship",
  training: "Pelatihan",
  research: "Riset",
  other: "Lainnya",
} as const;

export const opportunityModeLabels = {
  online: "Online",
  onsite: "Tatap muka",
  hybrid: "Hybrid",
} as const;

export const opportunityFundingLabels = {
  full: "Penuh",
  partial: "Sebagian",
  none: "Tidak ada",
} as const;

export const opportunityTimeZones = [
  { value: "Asia/Jakarta", label: "WIB — Jakarta" },
  { value: "Asia/Makassar", label: "WITA — Makassar" },
  { value: "Asia/Jayapura", label: "WIT — Jayapura" },
  { value: "Asia/Singapore", label: "Singapura" },
  { value: "UTC", label: "UTC" },
] as const;
