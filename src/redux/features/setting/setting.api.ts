import { baseAPI } from "@/redux/baseApi/baseApi";

export const settingsAPI = baseAPI.injectEndpoints({
  endpoints: (build) => ({
    // ⭐ 1. Update Profile
    updateProfile: build.mutation({
      query: (data) => ({
        url: "/user/update-profile",
        method: "PATCH",
        body: data,
      }),
    }),

    // ⭐ 2. Change Password
    changePassword: build.mutation({
      query: (data) => ({
        url: "/auth/change-password",
        method: "POST",
        body: data,
      }),
    }),

    // ⭐ 3. Update Notification Preferences (CORRECT FORMAT)
    updateNotificationPreferences: build.mutation({
      query: (data) => ({
        url: "/user/update-notification-preferences",
        method: "PATCH",
        body: data, // must be raw JSON exactly like Postman
      }),
    }),
  }),
});

export const {
  useUpdateProfileMutation,
  useChangePasswordMutation,
  useUpdateNotificationPreferencesMutation,
} = settingsAPI;
