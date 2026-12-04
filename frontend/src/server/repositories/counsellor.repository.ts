import "server-only";
import type { IHttpClient } from "../http/http-client";
import type {
  CounsellorDetailDto,
  CounsellorDto,
  CounsellorFiltersDto,
  CounsellorListDto,
  CounsellorListQueryDto,
} from "./counsellor.dto";

/** Data access for the external counsellor API. No business logic here. */
export interface ICounsellorRepository {
  list(query: CounsellorListQueryDto): Promise<CounsellorListDto>;
  findById(id: number): Promise<CounsellorDto>;
  filters(): Promise<CounsellorFiltersDto["data"]>;
}

/** Cache times in seconds — online status changes often, filters rarely. */
const CACHE = { list: 120, detail: 120, filters: 3600 } as const;

export class CounsellorRepository implements ICounsellorRepository {
  constructor(private readonly http: IHttpClient) {}

  list(query: CounsellorListQueryDto): Promise<CounsellorListDto> {
    return this.http.get<CounsellorListDto>("/counsellors", {
      query: { ...query },
      revalidate: CACHE.list,
    });
  }

  async findById(id: number): Promise<CounsellorDto> {
    const res = await this.http.get<CounsellorDetailDto>(`/counsellors/${id}`, {
      revalidate: CACHE.detail,
    });
    return res.data;
  }

  async filters(): Promise<CounsellorFiltersDto["data"]> {
    const res = await this.http.get<CounsellorFiltersDto>("/filters", {
      revalidate: CACHE.filters,
    });
    return res.data;
  }
}
