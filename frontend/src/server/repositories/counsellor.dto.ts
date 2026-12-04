/** Raw shapes returned by {{base_url}}/api/external (see the Postman collection). */

export interface IdNameDto {
  id: number;
  name: string;
}

export interface IdTitleDto {
  id: number;
  title: string;
}

export interface FeeDto {
  consultation_fee: number;
  platform_fee: number;
  gst: number;
  total: number;
}

export interface CounsellorDto {
  id: number;
  name: string;
  gender: string | null;
  experience: string | null;
  education_qualification: string | null;
  short_description: string | null;
  patients_count: number | null;
  is_online: boolean;
  image: { url?: string; thumb?: string; preview?: string } | null;
  rating: { average: number; count: number } | null;
  languages: IdNameDto[];
  expertise: IdNameDto[];
  categories: IdTitleDto[];
  fees: { audio?: FeeDto | null; video?: FeeDto | null } | null;
  /** Detail endpoint only */
  description?: string | null;
  message?: string | null;
}

export interface CounsellorListDto {
  status: boolean;
  data: CounsellorDto[];
  skip: number;
  limit: number;
  total: number;
  has_more: boolean;
}

export interface CounsellorDetailDto {
  status: boolean;
  data: CounsellorDto;
}

export interface CounsellorFiltersDto {
  status: boolean;
  data: {
    categories: IdTitleDto[];
    expertise: IdNameDto[];
    languages: IdNameDto[];
    audio_amount: { min: number; max: number } | null;
    video_amount: { min: number; max: number } | null;
  };
}

/** Query params accepted by GET /counsellors */
export interface CounsellorListQueryDto {
  search?: string;
  category_id?: number;
  expertise_ids?: string;
  language_ids?: string;
  audio_amounts?: string;
  video_amounts?: string;
  online?: 1;
  skip?: number;
  limit?: number;
}
