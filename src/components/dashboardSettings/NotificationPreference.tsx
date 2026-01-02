// import React from "react";
// import { useForm, Controller } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";

// const notificationSchema = z.object({
//   emailNotifications: z.boolean(),
//   bookingNotifications: z.boolean(),
//   reviewNotifications: z.boolean(),
//   chatNotifications: z.boolean(),
// });

// type NotificationFormValues = z.infer<typeof notificationSchema>;

// const CustomSwitch: React.FC<{
//   checked: boolean;
//   onCheckedChange: (checked: boolean) => void;
//   "aria-label"?: string;
// }> = ({ checked, onCheckedChange, "aria-label": ariaLabel }) => {
//   return (
//     <button
//       type="button"
//       role="switch"
//       aria-checked={checked}
//       aria-label={ariaLabel}
//       onClick={() => onCheckedChange(!checked)}
//       onKeyDown={(e) => {
//         if (e.key === " " || e.key === "Enter") {
//           e.preventDefault();
//           onCheckedChange(!checked);
//         }
//       }}
//       className={`relative inline-flex items-center rounded-full transition-colors duration-300 cursor-pointer
//         focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2
//         ${checked ? "bg-black" : "bg-gray-300 "}
//         h-5 w-10`}
//     >
//       <span
//         className={`inline-block rounded-full bg-white shadow-md transform transition-transform duration-300
//           ${
//             checked
//               ? "translate-x-5 sm:translate-x-5.5"
//               : "translate-x-0.5 cursor-pointer"
//           }
//           h-4 w-4`}
//       />
//     </button>
//   );
// };

// const NotificationPreference: React.FC = () => {
//   const {
//     control,
//     handleSubmit,
//     formState: { isSubmitting },
//   } = useForm<NotificationFormValues>({
//     resolver: zodResolver(notificationSchema),
//     defaultValues: {
//       emailNotifications: false,
//       bookingNotifications: false,
//       reviewNotifications: false,
//       chatNotifications: false,
//     },
//   });

//   const onSubmit = async (values: NotificationFormValues) => {
//     try {
//       await new Promise((resolve) => setTimeout(resolve, 800));
//       console.log("Saved:", values);
//       alert("Preferences saved successfully!");
//     } catch (err) {
//       console.error(err);
//       alert("Failed to save preferences.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-2">
//       <div className="mx-auto">
//         <div className="bg-white rounded-xl shadow-sm overflow-hidden">
//           {/* Header */}
//           <div className="p-6 sm:p-8 lg:p-10 border-b border-gray-200">
//             <h1 className="text-xl md:text-2xl font-medium text-gray-900 mb-2">
//               Notification Preferences
//             </h1>
//             <p className="text-sm text-gray-500">
//               Choose how you want to be notified about activity
//             </p>
//           </div>

//           {/* Form */}
//           <form
//             onSubmit={handleSubmit(onSubmit)}
//             className="divide-y divide-gray-200"
//           >
//             {[
//               {
//                 id: "emailNotifications",
//                 title: "Email Notifications",
//                 desc: "Receive email updates about your account activity",
//               },
//               {
//                 id: "bookingNotifications",
//                 title: "Booking Notifications",
//                 desc: "Get notified when you receive new booking requests",
//               },
//               {
//                 id: "reviewNotifications",
//                 title: "Review Notifications",
//                 desc: "Get notified when you receive new reviews",
//               },
//               {
//                 id: "chatNotifications",
//                 title: "Chat Notifications",
//                 desc: "Get notified when you receive new messages",
//               },
//             ].map(({ id, title, desc }) => (
//               <div
//                 key={id}
//                 className="p-4 sm:p-6 lg:p-8 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap"
//               >
//                 <div className="flex-1 min-w-[200px]">
//                   <h3 className="text-base font-medium text-gray-900 mb-1">
//                     {title}
//                   </h3>
//                   <p className="text-sm text-gray-500">{desc}</p>
//                 </div>

//                 <Controller
//                   control={control}
//                   name={id as keyof NotificationFormValues}
//                   render={({ field }) => (
//                     <CustomSwitch
//                       checked={field.value}
//                       onCheckedChange={(val) => {
//                         field.onChange(val);
//                         console.log(`${id}:`, val);
//                       }}
//                       aria-label={`Toggle ${title}`}
//                     />
//                   )}
//                 />
//               </div>
//             ))}

//             {/* Save Button */}
//             <div className="p-6 sm:p-8 lg:p-10 border-t border-gray-200">
//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-medium text-sm sm:text-base rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
//               >
//                 {isSubmitting ? "Saving..." : "Save Preferences"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NotificationPreference;
"use client";
import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUpdateNotificationPreferencesMutation } from "@/redux/features/setting/setting.api";
import { toast } from "sonner";

const notificationSchema = z.object({
  emailNotifications: z.boolean(),
  bookingNotifications: z.boolean(),
  reviewNotifications: z.boolean(),
  chatNotifications: z.boolean(),
});

type NotificationFormValues = z.infer<typeof notificationSchema>;

const CustomSwitch: React.FC<{
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  "aria-label"?: string;
}> = ({ checked, onCheckedChange, "aria-label": ariaLabel }) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onCheckedChange(!checked)}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          onCheckedChange(!checked);
        }
      }}
      className={`relative inline-flex items-center rounded-full transition-colors duration-300 cursor-pointer 
        focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2
        ${checked ? "bg-black" : "bg-gray-300 "}
        h-5 w-10`}
    >
      <span
        className={`inline-block rounded-full bg-white shadow-md transform transition-transform duration-300
          ${
            checked
              ? "translate-x-5 sm:translate-x-5.5"
              : "translate-x-0.5 cursor-pointer"
          }
          h-4 w-4`}
      />
    </button>
  );
};

const NotificationPreference: React.FC = () => {
  const [updateNotificationPreferences] =
    useUpdateNotificationPreferencesMutation();

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<NotificationFormValues>({
    resolver: zodResolver(notificationSchema),
    defaultValues: {
      emailNotifications: false,
      bookingNotifications: false,
      reviewNotifications: false,
      chatNotifications: false,
    },
  });

  // ⭐ Load data from LocalStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user") || "{}");

    if (stored?.notificationPreferences) {
      reset({
        emailNotifications:
          stored.notificationPreferences.emailNotifications ?? false,
        bookingNotifications:
          stored.notificationPreferences.bookingNotifications ?? false,
        reviewNotifications:
          stored.notificationPreferences.reviewNotifications ?? false,
        chatNotifications:
          stored.notificationPreferences.chatNotifications ?? false,
      });
    }
  }, [reset]);

  // ⭐ Submit to API + Update LocalStorage
  const onSubmit = async (values: NotificationFormValues) => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");

      const payload = {
        email: user.email, // backend requires email
        notificationPreferences: { ...values },
      };

      const res: any = await updateNotificationPreferences(payload).unwrap();

      if (res?.data) {
        // Update LocalStorage
        localStorage.setItem("user", JSON.stringify(res.data));
      }

      toast.success("Preferences saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to save preferences.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <div className="mx-auto">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-6 sm:p-8 lg:p-10 border-b border-gray-200">
            <h1 className="text-xl md:text-2xl font-medium text-gray-900 mb-2">
              Notification Preferences
            </h1>
            <p className="text-sm text-gray-500">
              Choose how you want to be notified about activity
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="divide-y divide-gray-200"
          >
            {[
              {
                id: "emailNotifications",
                title: "Email Notifications",
                desc: "Receive email updates about your account activity",
              },
              {
                id: "bookingNotifications",
                title: "Booking Notifications",
                desc: "Get notified when you receive new booking requests",
              },
              {
                id: "reviewNotifications",
                title: "Review Notifications",
                desc: "Get notified when you receive new reviews",
              },
              {
                id: "chatNotifications",
                title: "Chat Notifications",
                desc: "Get notified when you receive new messages",
              },
            ].map(({ id, title, desc }) => (
              <div
                key={id}
                className="p-4 sm:p-6 lg:p-8 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap"
              >
                <div className="flex-1 min-w-[200px]">
                  <h3 className="text-base font-medium text-gray-900 mb-1">
                    {title}
                  </h3>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>

                <Controller
                  control={control}
                  name={id as keyof NotificationFormValues}
                  render={({ field }) => (
                    <CustomSwitch
                      checked={field.value}
                      onCheckedChange={(val) => field.onChange(val)}
                      aria-label={`Toggle ${title}`}
                    />
                  )}
                />
              </div>
            ))}

            {/* Save Button */}
            <div className="p-6 sm:p-8 lg:p-10 border-t border-gray-200">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-medium text-sm sm:text-base rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                {isSubmitting ? "Saving..." : "Save Preferences"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NotificationPreference;
