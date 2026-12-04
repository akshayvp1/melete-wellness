import "server-only";
import type { Counsellor, CounsellorFilterOptions } from "@/features/counsellors/types";
import type { CounsellorDto, CounsellorFiltersDto } from "../repositories/counsellor.dto";

/** Collapses Windows line endings and trims; empty → null. */
function text(value: string | null | undefined): string | null {
  const cleaned = (value ?? "").replace(/\r\n?/g, "\n").trim();
  return cleaned || null;
}

export function toCounsellor(dto: CounsellorDto): Counsellor {
  return {
    id: dto.id,
    name: dto.name.trim(),
    gender: text(dto.gender),
    experience: text(dto.experience),
    qualification: text(dto.education_qualification),
    shortBio: text(dto.short_description),
    bio: text(dto.description),
    message: text(dto.message),
    patientsCount: dto.patients_count || null,
    isOnline: Boolean(dto.is_online),
    photo: dto.image?.preview || dto.image?.url || dto.image?.thumb || null,
    rating: dto.rating && dto.rating.count > 0 ? dto.rating : null,
    languages: dto.languages ?? [],
    expertise: dto.expertise ?? [],
    categories: (dto.categories ?? []).map((c) => ({
      id: c.id,
      name: text(c.title.replace(/[⁠​]/g, "")) ?? "",
    })),
    fees: {
      audio: dto.fees?.audio?.consultation_fee ?? null,
      video: dto.fees?.video?.consultation_fee ?? null,
    },
  };
}

export function toFilterOptions(dto: CounsellorFiltersDto["data"]): CounsellorFilterOptions {
  return {
    categories: dto.categories.map((c) => ({ id: c.id, name: c.title.trim() })),
    expertise: dto.expertise,
    languages: dto.languages,
  };
}
