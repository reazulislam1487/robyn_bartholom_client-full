"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useChangePasswordMutation } from "@/redux/features/setting/setting.api";
import { toast } from "sonner";

// ---------------- ZOD VALIDATION ----------------
const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must include at least 1 uppercase letter")
      .regex(/[a-z]/, "Must include at least 1 lowercase letter")
      .regex(/[0-9]/, "Must include at least 1 number")
      .regex(/[^A-Za-z0-9]/, "Must include at least 1 special character"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: "New password must be different from current password",
    path: ["newPassword"],
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type PasswordFormData = z.infer<typeof passwordSchema>;

// ---------------- COMPONENT ----------------
const ChangePassword: React.FC = () => {
  const [changePassword] = useChangePasswordMutation();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    mode: "onBlur",
  });

  // ---------------- SUBMIT HANDLER ----------------
  const onSubmit = async (data: PasswordFormData) => {
    setIsSubmitting(true);

    try {
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

      const payload = {
        email: storedUser.email, // ⭐ Backend requires this
        oldPassword: data.currentPassword,
        newPassword: data.newPassword,
        confirmNewPassword: data.confirmPassword,
      };

      const res: any = await changePassword(payload).unwrap();

      toast.success(res.message || "Password updated successfully!");
      reset();
    } catch (error: any) {
      console.error("Password update failed:", error);
      toast.error(
        error?.data?.message || "Failed to update password. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---------------- UI (unchanged) ----------------
  return (
    <div className="bg-gray-50 p-2">
      <div className="mx-auto">
        <div className="bg-white rounded-xl shadow-sm p-6 sm:p-8 lg:p-10">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-xl md:text-2xl font-medium text-gray-900 mb-2">
              Change Password
            </h1>
            <p className="text-sm text-gray-500">
              Update your password to keep your account secure
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Current Password */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  {...register("currentPassword")}
                  className={`w-full px-4 py-3 bg-gray-50 rounded-lg pr-12 focus:ring-2 ${
                    errors.currentPassword ? "ring-red-500" : ""
                  }`}
                  placeholder="Enter your current password"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showCurrentPassword ? <Eye /> : <EyeOff />}
                </button>
              </div>
              {errors.currentPassword && (
                <p className="text-red-600 text-sm">
                  {errors.currentPassword.message}
                </p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-medium mb-2">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  {...register("newPassword")}
                  className={`w-full px-4 py-3 bg-gray-50 rounded-lg pr-12 focus:ring-2 ${
                    errors.newPassword ? "ring-red-500" : ""
                  }`}
                  placeholder="Enter your new password"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showNewPassword ? <Eye /> : <EyeOff />}
                </button>
              </div>
              {errors.newPassword && (
                <p className="text-red-600 text-sm">
                  {errors.newPassword.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  {...register("confirmPassword")}
                  className={`w-full px-4 py-3 bg-gray-50 rounded-lg pr-12 focus:ring-2 ${
                    errors.confirmPassword ? "ring-red-500" : ""
                  }`}
                  placeholder="Confirm your new password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showConfirmPassword ? <Eye /> : <EyeOff />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-600 text-sm">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Submit button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer sm:w-auto px-6 py-3 bg-blue-500 text-white rounded-lg flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" /> Updating...
                  </>
                ) : (
                  "Update Password"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
