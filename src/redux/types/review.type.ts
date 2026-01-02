export interface Review {
  _id: string;
  name: string;
  email: string;
  role: string;
  rating: number;
  yourReview: string;
  status: "pending" | "approved" | "rejected" | string;
  createDate: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface PaginationInfo {
  total?: number,
  page: number,
  limit: number,
  totalPages?: number
}

export interface ReviewsResponse {
  data: {
    data: Review[];
    pagination?: PaginationInfo;
  };
}

export type ReviewCreate = {
  name: string;
  email: string;
  role?: string;
  rating: number;
  yourReview: string;
};
