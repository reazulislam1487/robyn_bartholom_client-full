import { baseAPI } from "@/redux/baseApi/baseApi";
import { ContactResponse } from "@/redux/types/contact.type";
import { PaginationInfo, ReviewCreate, ReviewsResponse } from "@/redux/types/review.type";

export const reviewAPI = baseAPI.injectEndpoints({
    endpoints: (build) => ({
        getReviews: build.query<ReviewsResponse, PaginationInfo>({
            query: (params) => ({
                url: "/reviews",
                method: "GET",
                params,
            }),
            providesTags: ["Reviews"],
        }),
        getReviewsWithoutPagination: build.query<ReviewsResponse, void>({
            query: () => ({
                url: "/reviews",
                method: "GET",
            }),
            providesTags: ["Reviews"],
        }),

        getReviewsWithPagination: build.query<ReviewsResponse, void>({
            query: () => ({
                url: "/reviews",
                method: "GET",
            }),
            providesTags: ["Reviews"],
        }),
        reviewCreate: build.mutation<ContactResponse, ReviewCreate>({
            query: (data) => ({
                url: "/reviews/create",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Reviews"],
        }),

        reviewsApprovedStatus: build.mutation<ContactResponse, string>({
            query: (id: string) => ({
                url: `/reviews/${id}`,
                method: "PATCH",
                body: { status: "approved" },
            }),
            invalidatesTags: ["Reviews"],
        }),
        reviewsRejectedStatus: build.mutation<ContactResponse, string>({
            query: (id: string) => ({
                url: `/reviews/${id}`,
                method: "PATCH",
                body: { status: "rejected" },
            }),
            invalidatesTags: ["Reviews"],
        }),
        deleteReviews: build.mutation<ContactResponse, string>({
            query: (id: string) => ({
                url: `/reviews/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Reviews"],
        }),
    }),
});

export const { useGetReviewsQuery, useGetReviewsWithoutPaginationQuery, useGetReviewsWithPaginationQuery, useReviewCreateMutation, useReviewsApprovedStatusMutation, useReviewsRejectedStatusMutation, useDeleteReviewsMutation } = reviewAPI;
