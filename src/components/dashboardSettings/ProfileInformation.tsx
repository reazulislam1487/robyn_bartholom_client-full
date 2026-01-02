/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import img from "@/assets/images/profileImg.png";
import { useUpdateProfileMutation } from "@/redux/features/setting/setting.api";
import { toast } from "sonner";

// ⭐ All fields OPTIONAL except email (readOnly but required)
const profileSchema = z.object({
  firstName: z.string().optional().or(z.literal("")),
  lastName: z.string().optional().or(z.literal("")),
  email: z.string().email(), // readOnly but required
  phone: z.string().optional().or(z.literal("")),
  professionalTitle: z.string().optional().or(z.literal("")),
  bio: z.string().optional().or(z.literal("")),
  location: z.string().optional().or(z.literal("")),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const ProfileInformation: React.FC = () => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [updateProfile] = useUpdateProfileMutation();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  });

  // ⭐ Load user from LocalStorage (CamelCase mapping)
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user") || "{}");

    reset({
      firstName: stored.firstName || "",
      lastName: stored.lastName || "",
      email: stored.email || "",
      phone: stored.phone || "",
      professionalTitle: stored.professionalTitle || "",
      bio: stored.bio || "",
      location: stored.location || "",
    });

    setPreviewImage(stored.imageUrl || null);
  }, [reset]);

  // ⭐ Handle Photo Change
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  // ⭐ Submit + API + LocalStorage Update
  const onSubmit = async (data: ProfileFormData) => {
    try {

      const payload = new FormData();

      const payloadData = {
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        email: data.email,
        phone: data.phone || "",
        professionalTitle: data.professionalTitle || "",
        bio: data.bio || "",
        location: data.location || "",
      };

      payload.append("data", JSON.stringify(payloadData));
      if (imageFile) payload.append("image", imageFile);

      const res = await updateProfile(payload).unwrap();

      if (res?.data) {
        localStorage.setItem("user", JSON.stringify(res.data));
        reset(res.data);
        setPreviewImage(res.data.imageUrl);
      }

      toast.success("Profile updated successfully");
    } catch (error: any) {
      console.log(error);
      toast.error(error?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen md:p-2">
      <div className="mx-auto">
        <div className="bg-white rounded-xl shadow-sm p-6 sm:p-8 lg:p-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-xl md:text-2xl font-medium text-gray-900 mb-2">
              Profile Information
            </h1>
            <p className="text-sm text-gray-500">
              Update your personal and professional information
            </p>
          </div>

          {/* Profile Photo */}
          <div className="mb-8 pb-8 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="relative">
                <img
                  src={previewImage || img}
                  alt="Profile"
                  className="w-20 h-20 rounded-full object-cover"
                />
              </div>

              <div className="flex-1">
                <label
                  htmlFor="profileImage"
                  className="w-fit text-gray-600 hover:text-gray-700 font-medium text-sm mb-1 transition-colors rounded-[10px] px-4 py-1 border border-gray-200 hover:border-gray-400 flex items-center gap-2 cursor-pointer"
                >
                  Change Photo
                </label>

                <input
                  id="profileImage"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />

                <p className="text-xs text-gray-500">
                  JPG, PNG or GIF, max 2MB
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* First + Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  First Name
                </label>
                <input
                  {...register("firstName")}
                  className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:ring-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Last Name
                </label>
                <input
                  {...register("lastName")}
                  className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:ring-2"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <input
                readOnly
                {...register("email")}
                className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:ring-2"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Phone Number
              </label>
              <input
                {...register("phone")}
                className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:ring-2"
              />
            </div>

            {/* Professional Title */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Professional Title
              </label>
              <input
                {...register("professionalTitle")}
                className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:ring-2"
              />
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium mb-2">Bio</label>
              <textarea
                {...register("bio")}
                rows={4}
                className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:ring-2"
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium mb-2">Location</label>
              <input
                {...register("location")}
                className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:ring-2"
              />
            </div>

            {/* Save */}
            <div className="pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 cursor-pointer py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
              >
                {isSubmitting ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileInformation;
