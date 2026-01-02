/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Image as ImageIcon } from "lucide-react";
import BaseDialog from "@/common/BaseDialog";
import { usePortfolioCreateMutation } from "@/redux/features/portfolio/portfolio.api";
import { toast } from "sonner";

// Zod validation schema
const portfolioFormSchema = z.object({
  title: z.string().min(1, "Project title is required"),
  network: z.string().min(1, "Network/Production is required"),
  year: z.number().optional(),
  role: z.string().min(1, "Your role is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  image: z.instanceof(File).optional(),
});

type PortfolioFormData = z.infer<typeof portfolioFormSchema>;

interface AddPortfolioDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

// Helper to convert file to base64 string
const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

const AddPortfolioDialog = ({ open, setOpen }: AddPortfolioDialogProps) => {
  const [portfolioCreate] = usePortfolioCreateMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<PortfolioFormData>({
    resolver: zodResolver(portfolioFormSchema),
    defaultValues: {
      title: "",
      network: "",
      year: undefined,
      role: "",
      description: "",
    },
  });

  const imageFile = watch("image");

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) setValue("image", file);
  };

  const onSubmit = async (items: PortfolioFormData) => {
    try {
      let imageString = "";
      if (items.image) {
        imageString = await fileToBase64(items.image); // convert file to base64 string
      }
      const { title, network, year, role, description } = items;
      const data = {
        title,
        network,
        year,
        role,
        description,
      };
      const formData = new FormData();
      formData.append("data", JSON.stringify(data));

      formData.append("image", imageString);
      const res = await portfolioCreate(formData).unwrap();
      if (res.success === true) {
        toast.success(res.message);
      }
      reset();
      setOpen(false);
    } catch (error: any) {
      toast.error(error?.data?.message || "An unknown error occurred.");
    }
  };

  const handleClose = () => {
    reset();
    setOpen(false);
  };

  return (
    <BaseDialog
      open={open}
      setOpen={setOpen}
      title="Add Portfolio Project"
      description="Add a new consulting project to your portfolio"
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 px-2">
        {/* Project Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Project Title <span className="text-red-500">*</span>
          </label>
          <input
            {...register("title")}
            type="text"
            id="title"
            placeholder="e.g., NBC's Dateline: The Shadow"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
          />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
        </div>

        {/* Network / Production */}
        <div>
          <label htmlFor="network" className="block text-sm font-medium text-gray-700 mb-1">
            Network / Production <span className="text-red-500">*</span>
          </label>
          <input
            {...register("network")}
            type="text"
            id="network"
            placeholder="e.g., NBC"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
          />
          {errors.network && <p className="mt-1 text-sm text-red-600">{errors.network.message}</p>}
        </div>

        {/* Year and Role */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">
              Year
            </label>
            <input
              {...register("year", { valueAsNumber: true })}
              type="number"
              id="year"
              placeholder="e.g., 2024"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
            />
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
              Your Role <span className="text-red-500">*</span>
            </label>
            <input
              {...register("role")}
              type="text"
              id="role"
              placeholder="e.g., Frontend Developer"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
            />
            {errors.role && <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>}
          </div>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            {...register("description")}
            id="description"
            rows={3}
            placeholder="Describe your consulting work on this project..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg transition-colors resize-none bg-gray-50 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
          {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
        </div>

        {/* Project Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Project Image
          </label>
          <label
            htmlFor="image-upload"
            className="group block cursor-pointer mt-1 px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg text-center  hover:bg-gray-50 transition-colors hover:border-blue-600"
          >
            <input
              id="image-upload"
              type="file"
              className="sr-only"
              accept="image/*"
              onChange={handleImageChange}
            />

            {imageFile ? (
              <div className="flex flex-col items-center">
                <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                <p className="text-sm font-medium text-gray-900">{imageFile.name}</p>
                <p className="text-xs text-gray-500">
                  {(imageFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            ) : (
              <>
                <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-600">Click anywhere to upload</p>
                <p className="mt-1 text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
              </>
            )}
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {isSubmitting ? "Saving..." : "Save Project"}
          </button>
        </div>
      </form>
    </BaseDialog>
  );
};

export default AddPortfolioDialog;
