/* eslint-disable @typescript-eslint/no-explicit-any */

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { CalendarIcon, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { useState } from "react";
import BaseSelect from "@/common/BaseSelect";
import { useBookingsPostMutation } from "@/redux/features/booking/booking.api";
import { toast } from "sonner";

const formSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  consultationType: z.string().min(1, "Select a consultation type"),
  preferredTime: z.string().min(1, "Select preferred time"),
  additionalInfo: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const consultationTypes = [
  { label: "Script Review", value: "Script Review" },
  { label: "Technical Advice", value: "Technical Advice" },
  { label: "Production Accuracy Check", value: "Production Accuracy Check" },
  { label: "On-Set Consulting", value: "On-Set Consulting" },
  { label: "General Consultation", value: "General Consultation" },
];

const timeSlots = [
  { label: "9:00 - 10:00", value: "9:00-10:00" },
  { label: "10:00 - 11:00", value: "10:00-11:00" },
  { label: "11:00 - 12:00", value: "11:00-12:00" },
  { label: "12:00 - 13:00", value: "12:00-13:00" },
  { label: "13:00 - 14:00", value: "13:00-14:00" },
  { label: "14:00 - 15:00", value: "14:00-15:00" },
  { label: "15:00 - 16:00", value: "15:00-16:00" },
  { label: "16:00 - 17:00", value: "16:00-17:00" }
];

const ConsultationDetails = () => {
  const [postBooking] = useBookingsPostMutation();
  const [preferredDate, setPreferredDate] = useState<Date | undefined>(new Date());
  const [openDate, setOpenDate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue, watch, reset } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      consultationType: "",
      preferredTime: "",
      additionalInfo: "",
    },
  });

  const selectedTime = watch("preferredTime");

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const formattedData = {
        ...data,
        preferredDate: preferredDate ? format(preferredDate, "yyyy-MM-dd") : "",
      };
      const res = await postBooking(formattedData).unwrap();
      reset();
      if (res.success === true) {
        toast.success(res?.message || "Form submitted successfully!");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "An unknown error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 py-12 md:py-20 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ===== LEFT FORM SECTION ===== */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Consultation Details</h2>
            <p className="text-gray-600 text-sm">
              Fill out the form below and we’ll get back to you within 24 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Full Name & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["fullName", "email"].map((field) => (
                <div key={field}>
                  <label className="text-sm font-medium text-gray-700">
                    {field === "fullName" ? "Full Name" : "Email Address"}{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type={field === "email" ? "email" : "text"}
                    placeholder={field === "fullName" ? "John Doe" : "john@example.com"}
                    {...register(field as "fullName" | "email")}
                    className={cn(
                      "mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50",
                      errors[field as "fullName" | "email"] && "border-red-500"
                    )}
                  />
                  {errors[field as "fullName" | "email"] && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors[field as "fullName" | "email"]?.message}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Company */}
            <div>
              <label className="text-sm font-medium text-gray-700">Company / Production Name</label>
              <input
                placeholder="Production Company Name"
                {...register("company")}
                className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
              />
            </div>

            {/* Consultation Type */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Type of Consultation <span className="text-red-500">*</span>
              </label>
              <BaseSelect
                options={consultationTypes}
                value={""}
                onChange={(val) => setValue("consultationType", val)}
                placeholder="Select consultation type"
                className="mt-2 border-gray-200 focus:border-blue-600"
              />
              {errors.consultationType && (
                <p className="text-sm text-red-500 mt-1">{errors.consultationType.message}</p>
              )}
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Date */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Preferred Date <span className="text-red-500">*</span>
                </label>
                <Popover open={openDate} onOpenChange={setOpenDate}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="mt-2 w-full justify-start text-left font-normal border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition bg-gray-50 cursor-pointer"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {preferredDate ? format(preferredDate, "PPP") : "Select a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start" sideOffset={6}>
                    <Calendar
                      mode="single"
                      selected={preferredDate}
                      onSelect={(date) => {
                        setPreferredDate(date);
                        setOpenDate(false);
                      }}
                      captionLayout="dropdown"
                      className="rounded-md border shadow-sm"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Time */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Preferred Time <span className="text-red-500">*</span>
                </label>
                <BaseSelect
                  options={timeSlots}
                  value={selectedTime}  // <-- bind the selected value
                  onChange={(val) => setValue("preferredTime", val)}  // update form state
                  placeholder="Select time slot"
                  className="mt-2 border-gray-200 focus:border-blue-600 bg-gray-50"
                />
                {errors.preferredTime && (
                  <p className="text-sm text-red-500 mt-1">{errors.preferredTime.message}</p>
                )}
              </div>
            </div>

            {/* Additional Info */}
            <div>
              <label className="text-sm font-medium text-gray-700">Additional Information</label>
              <textarea
                rows={4}
                placeholder="Tell me about your project..."
                {...register("additionalInfo")}
                className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50 resize-none"
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4 cursor-pointer"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Booking Request"}
            </Button>
            <p className="text-xs text-gray-500 text-center mt-3">
              <span className="text-red-500">*</span> Required fields. You’ll receive a confirmation email after submission.
            </p>
          </form>
        </div>

        {/* ===== RIGHT SIDEBAR ===== */}
        <div className="space-y-5">
          {/* What to Expect */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">What to Expect</h3>
            {[{ title: "Quick Response", desc: "Confirmation within 24 hours" },
            { title: "Flexible Scheduling", desc: "Virtual or in-person options" },
            { title: "Expert Guidance", desc: "30+ years of experience" },
            { title: "Confidential", desc: "Your project details are secure" }].map((item, i) => (
              <div key={i} className="flex items-start gap-3 mb-3">
                <div className="shrink-0 flex items-center justify-center mt-0.5">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{item.title}</p>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Consultation Services */}
          <div className="rounded-2xl p-6 bg-linear-to-br from-blue-500 to-blue-600 text-white shadow-md">
            <h3 className="text-lg font-semibold mb-4">Consultation Services</h3>
            <div className="flex flex-wrap gap-2">
              {consultationTypes.map((tag) => (
                <span key={tag.value} className="px-3 py-1.5 bg-white/20 rounded-full text-xs">{tag.label}</span>
              ))}
            </div>
          </div>

          {/* Need Help */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Need Help?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Have questions about booking? Feel free to reach out directly.
            </p>
            <Button
              variant="outline"
              className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 cursor-pointer"
            >
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationDetails;
