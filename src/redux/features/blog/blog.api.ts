import { baseAPI } from "@/redux/baseApi/baseApi";
import { GetBlogResponse, TBlogResponse } from "@/redux/types/blog.type";
import { ContactResponse } from "@/redux/types/contact.type";

export const blogAPI = baseAPI.injectEndpoints({
    endpoints: (build) => ({
        blogCreate: build.mutation<ContactResponse, FormData>({
            query: (data) => ({
                url: "/blog/create",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Blogs"],
        }),
        getThreeBlogs: build.query<TBlogResponse, void>({
            query: () => ({
                url: "/blog/latest",
                method: "GET",
            }),
            providesTags: ["Blogs"],
        }),
        getAllBlogs: build.query<TBlogResponse, void>({
            query: () => ({
                url: "/blog",
                method: "GET",
            }),
            providesTags: ["Blogs"],
        }),
        getSingelBlog: build.query<GetBlogResponse, string>({
            query: (id) => ({
                url: `/blog/${id}`,
                method: "GET",
            }),
            providesTags: ["Blogs"],
        }),
        blogUpdate: build.mutation<ContactResponse, { id: string, data: FormData }>({
            query: ({ id, data }) => ({
                url: `/blog/${id}`,
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: ["Blogs"],
        }),
        deleteBlog: build.mutation<ContactResponse, string>({
            query: (id: string) => ({
                url: `/blog/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Blogs"],
        }),
    }),
});

export const { useBlogCreateMutation, useGetThreeBlogsQuery, useGetAllBlogsQuery, useGetSingelBlogQuery, useBlogUpdateMutation, useDeleteBlogMutation } = blogAPI;
