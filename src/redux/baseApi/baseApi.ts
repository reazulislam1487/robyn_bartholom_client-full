import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseAPI = createApi({
  reducerPath: "baseAPI",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
  }),
  tagTypes: ["Auth", "Portfolios", "Blogs", "Users", "Reviews", "Bookings", "Contact", "Messages", "Analytics"],
  endpoints: () => ({}),
});
