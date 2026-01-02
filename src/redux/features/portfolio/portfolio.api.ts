import { baseAPI } from "@/redux/baseApi/baseApi";
import { ContactResponse } from "@/redux/types/contact.type";
import { PortfolioResponse, PortfolioSomeResponse, SinglePortfolioResponse } from "@/redux/types/portfolio.type";

export const portfolioAPI = baseAPI.injectEndpoints({
    endpoints: (build) => ({
        portfolioCreate: build.mutation<ContactResponse, FormData>({
            query: (data) => ({
                url: "/portfolio/create",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Portfolios"],
        }),
        getFourPortfolios: build.query<PortfolioSomeResponse, void>({
            query: () => ({
                url: "/portfolio/four-portfolios",
                method: "GET",
            }),
            providesTags: ["Portfolios"],
        }),
        getAllPortfolios: build.query<PortfolioResponse, { page?: number; limit?: number }>({
            query: ({ page = 1, limit = 6 } = {}) => ({
                url: "/portfolio",
                method: "GET",
                params: { page, limit }
            }),
            providesTags: ["Portfolios"],
        }),

        getSingelPortfolio: build.query<SinglePortfolioResponse, string>({
            query: (id) => ({
                url: `/portfolio/${id}`,
                method: "GET",
            }),
            providesTags: ["Portfolios"],
        }),

        portfolioUpdate: build.mutation<ContactResponse, { id: string, data: FormData }>({
            query: ({ id, data }) => ({
                url: `/portfolio/update/${id}`,
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: ["Portfolios"],
        }),
        portfolioDelete: build.mutation<ContactResponse, string>({
            query: (id) => ({
                url: `/portfolio/delete/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Portfolios"],
        }),

    }),
});

export const { usePortfolioCreateMutation, useGetFourPortfoliosQuery, useGetAllPortfoliosQuery, useGetSingelPortfolioQuery, usePortfolioUpdateMutation, usePortfolioDeleteMutation } = portfolioAPI;
