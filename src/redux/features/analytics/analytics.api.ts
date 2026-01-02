import { baseAPI } from "@/redux/baseApi/baseApi";

export const analyticsAPI = baseAPI.injectEndpoints({
    endpoints: (build) => ({
        analyticsCreate: build.mutation({
            query: (data) => ({
                url: "/analytics/create",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Analytics"],
        }),
    }),
});

export const { useAnalyticsCreateMutation } = analyticsAPI;
