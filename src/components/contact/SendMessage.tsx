/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, SendHorizonal } from "lucide-react";
import OfficeHours from "./OfficeHours";
import { toast } from "sonner";
import { useState } from "react";
import { useSendMessagePostMutation } from "@/redux/features/message/message.api";

const reviewSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  replyTo: z.string().email("Enter a valid email"),
  subject: z.string().optional(),
  text: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof reviewSchema>;

const SendMessage = () => {

  const [message] = useSendMessagePostMutation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(reviewSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const finalData = {
        ...data,
        to: "reazulislam1487@gmail.com",
      };
      const res = await message(finalData).unwrap();
      if (res.success === true) {
        toast.success(res.message);
      }
      reset();
    } catch (error: any) {
      toast.error(error?.data?.message || "An unknown error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full md:w-3/4">
      <div className="mx-auto p-6 bg-white rounded-2xl shadow-sm border border-gray-200">
        <div>
          <h6 className="text-lg md:text-xl font-semibold text-gray-900">
            Send Message
          </h6>
          <p className="text-sm text-gray-500 mt-1 md:mt-2">
            Fill out the form below and I'll respond within 24 hours
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
          {/* Name & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="John Doe"
                {...register("fullName")}
                className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
              />
              {errors.fullName && (
                <p className="text-sm text-red-600 mt-1">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                {...register("replyTo")}
                className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
              />
              {errors.replyTo && (
                <p className="text-sm text-red-600 mt-1">{errors.replyTo.message}</p>
              )}
            </div>
          </div>

          {/* Subject / Role */}
          <div>
            <label className="text-sm font-medium text-gray-700">Subject</label>
            <input
              placeholder="How can I help you?"
              {...register("subject")}
              className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
            />
          </div>

          {/* Message / Review */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={5}
              placeholder="Share your experience..."
              {...register("text")}
              className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50 resize-none"
            />
            {errors.text && (
              <p className="text-sm text-red-600 mt-1">{errors.text.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-lg text-base font-semibold hover:bg-blue-700 transition cursor-pointer"
            disabled={isSubmitting}
          >
            {isSubmitting ? <SendHorizonal className="w-5 h-5" /> : <Send className="w-5 h-5" />} {isSubmitting ? "Sending..." : "Send Message"}
          </button>

          <p className="text-xs text-gray-500 text-center">
            * Required fields.
          </p>
        </form>
      </div>
      <div className="mt-10 md:mt-[60px]">
        <OfficeHours />
      </div>
    </div>
  );
};

export default SendMessage;
