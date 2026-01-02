import { baseAPI } from "@/redux/baseApi/baseApi";
import { ContactResponse } from "@/redux/types/contact.type";
import { EmailsResponse } from "@/redux/types/message.type";
import { ContactEmail } from "@/redux/types/sendMessage.type";

export const contactAPI = baseAPI.injectEndpoints({
    endpoints: (build) => ({
        sendMessagePost: build.mutation<ContactResponse, ContactEmail>({
            query: (data) => ({
                url: "/email/create",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Messages"],
        }),
        getRecentMessage: build.query<EmailsResponse, void>({
            query: () => ({
                url: "/email/get-all?limit=3",
                method: "GET",
            }),
            providesTags: ["Messages"],
        }),
    }),
});

export const { useSendMessagePostMutation, useGetRecentMessageQuery } = contactAPI;
