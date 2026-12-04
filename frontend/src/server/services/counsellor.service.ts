import "server-only";
import type {
  Counsellor,
  CounsellorFilterOptions,
  CounsellorPage,
  CounsellorSearchParams,
} from "@/features/counsellors/types";
import { HttpError } from "../http/http-client";
import type { ICounsellorRepository } from "../repositories/counsellor.repository";
import { toCounsellor, toFilterOptions } from "./counsellor.mapper";

export const COUNSELLORS_PER_PAGE = 12;

/** Business logic for counsellors. Depends only on the repository interface. */
export interface ICounsellorService {
  search(params: CounsellorSearchParams): Promise<CounsellorPage>;
  featured(count: number): Promise<Counsellor[]>;
  getById(id: number): Promise<Counsellor | null>;
  filterOptions(): Promise<CounsellorFilterOptions>;
}

export class CounsellorService implements ICounsellorService {
  constructor(private readonly repository: ICounsellorRepository) {}

  async search(params: CounsellorSearchParams): Promise<CounsellorPage> {
    const page = Math.max(1, params.page);
    const res = await this.repository.list({
      search: params.q,
      category_id: params.category,
      language_ids: params.language ? String(params.language) : undefined,
      expertise_ids: params.expertise ? String(params.expertise) : undefined,
      online: params.online ? 1 : undefined,
      skip: (page - 1) * COUNSELLORS_PER_PAGE,
      limit: COUNSELLORS_PER_PAGE,
    });

    return {
      items: res.data.map(toCounsellor),
      total: res.total,
      page,
      pageCount: Math.max(1, Math.ceil(res.total / COUNSELLORS_PER_PAGE)),
    };
  }

  async featured(count: number): Promise<Counsellor[]> {
    const res = await this.repository.list({ skip: 0, limit: count });
    return res.data.map(toCounsellor);
  }

  /** Returns null when the counsellor doesn't exist or isn't listed. */
  async getById(id: number): Promise<Counsellor | null> {
    try {
      return toCounsellor(await this.repository.findById(id));
    } catch (error) {
      if (error instanceof HttpError && error.status === 404) return null;
      throw error;
    }
  }

  async filterOptions(): Promise<CounsellorFilterOptions> {
    return toFilterOptions(await this.repository.filters());
  }
}
