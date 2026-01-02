import { baseAPI } from "@/redux/baseApi/baseApi";
import { BookingTrendsResponse, ConsultationTypesResponse, DashboardStatsResponse, GetAllBookingResponse, RecentBookingsResponse } from "@/redux/types/allBookings.type";
import { ContactResponse } from "@/redux/types/contact.type";
import { BookingResponse, ConsultationRequest } from "@/types/bookings/bookings.type";

export const bookingAPI = baseAPI.injectEndpoints({
    endpoints: (build) => ({
        bookingsPost: build.mutation<BookingResponse, ConsultationRequest>({
            query: (data) => ({
                url: "/booking/create",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Bookings"],
        }),
        getAllBookings: build.query<GetAllBookingResponse, { page?: number; limit?: number }>({
            query: ({ page = 1, limit = 10 }) => ({
                url: `/booking?page=${page}&limit=${limit}`,
                method: "GET",
            }),
            providesTags: ["Bookings"],
        }),

        // dashbaord related api 
        getBookingSummary: build.query<DashboardStatsResponse, void>({
            query: () => ({
                url: "/email/dashboard/summary",
                method: "GET",
            }),
            providesTags: ["Bookings"],
        }),
        getBookingTrends: build.query<BookingTrendsResponse, void>({
            query: () => ({
                url: "/booking/trends",
                method: "GET",
            }),
            providesTags: ["Bookings"],
        }),
        getBookingConsultation: build.query<ConsultationTypesResponse, void>({
            query: () => ({
                url: "/booking/consultation",
                method: "GET",
            }),
            providesTags: ["Bookings"],
        }),
        getRecentBookings: build.query<RecentBookingsResponse, void>({
            query: () => ({
                url: "/booking/recent",
                method: "GET",
            }),
            providesTags: ["Bookings"],
        }),
        updateBookingCompletedStatus: build.mutation<ContactResponse, string>({
            query: (id: string) => ({
                url: `/booking/${id}`,
                method: "PATCH",
                body: { status: "completed" },
            }),
            invalidatesTags: ["Bookings"],
        }),
        updateBookingAcceptedStatus: build.mutation<ContactResponse, string>({
            query: (id: string) => ({
                url: `/booking/${id}`,
                method: "PATCH",
                body: { status: "accepted" },
            }),
            invalidatesTags: ["Bookings"],
        }),
        updateBookingDeclinedStatus: build.mutation<ContactResponse, string>({
            query: (id: string) => ({
                url: `/booking/${id}`,
                method: "PATCH",
                body: { status: "decline" },
            }),
            invalidatesTags: ["Bookings"],
        }),
        deleteBooking: build.mutation<ContactResponse, string>({
            query: (id: string) => ({
                url: `/booking/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Bookings"],
        }),
        
    }),
});

export const { useBookingsPostMutation, useGetAllBookingsQuery, useGetBookingSummaryQuery, useGetBookingTrendsQuery, useGetBookingConsultationQuery, useGetRecentBookingsQuery, useUpdateBookingCompletedStatusMutation, useUpdateBookingAcceptedStatusMutation, useUpdateBookingDeclinedStatusMutation, useDeleteBookingMutation } = bookingAPI;
