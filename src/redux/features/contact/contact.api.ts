import { baseAPI } from "@/redux/baseApi/baseApi";
import { ContactPayload, ContactResponse, EmailsResponse } from "@/redux/types/contact.type";

export const contactAPI = baseAPI.injectEndpoints({
    endpoints: (build) => ({
        contactPost: build.mutation<ContactResponse, ContactPayload>({
            query: (data) => ({
                url: "/caseReviewRequtest/create",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Contact"],
        }),
        getAllContact: build.query<EmailsResponse, void>({
            query: () => ({
                url: "/email/get-all",
                method: "GET",
            }),
            providesTags: ["Contact"],
        }),
    }),
});

export const { useContactPostMutation, useGetAllContactQuery } = contactAPI;
