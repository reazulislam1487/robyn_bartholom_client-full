/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Image as ImageIcon } from "lucide-react";
import BaseDialog from "@/common/BaseDialog";
import { useGetSingelPortfolioQuery, usePortfolioUpdateMutation } from "@/redux/features/portfolio/portfolio.api";
import { toast } from "sonner";

interface PortfolioFormData {
    title: string;
    network: string;
    year?: string;
    role: string;
    description: string;
    image?: File;
}

interface UpdatePortfolioDialogProps {
    portfolioId: string;
    updateDialogOpen: boolean;
    setUpdateDialogOpen: (open: boolean) => void;
}

const UpdatePortfolioDialog = ({ portfolioId, updateDialogOpen, setUpdateDialogOpen }: UpdatePortfolioDialogProps) => {
    const { data: response, isLoading } = useGetSingelPortfolioQuery(portfolioId);
    const portfolioData = response?.data;

    const [updatePortfolio] = usePortfolioUpdateMutation();

    const { register, handleSubmit, formState: { errors, isSubmitting }, reset, setValue, watch } = useForm<PortfolioFormData>({
        defaultValues: {
            title: "",
            network: "",
            year: "",
            role: "",
            description: "",
        },
    });

    // Populate form when portfolio data is loaded
    useEffect(() => {
        if (portfolioData) {
            reset({
                title: portfolioData.title || "",
                network: portfolioData.network || "",
                year: portfolioData.year?.toString() || "",
                role: portfolioData.role || "",
                description: portfolioData.description || "",
            });
        }
    }, [portfolioData, reset]);

    const imageFile = watch("image");

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) setValue("image", file);
    };

    const onSubmit = async (items: PortfolioFormData) => {
        try {
            const { title, network, year, role, description } = items;

            const data = { title, network, year, role, description };
            const formData = new FormData();
            formData.append("data", JSON.stringify(data));

            if (imageFile) {
                formData.append("image", imageFile);
            }

            const res = await updatePortfolio({ id: portfolioId, data: formData }).unwrap();
            if (res.success) toast.success(res.message);

            reset();
            setUpdateDialogOpen(false);
        } catch (error: any) {
            toast.error(error?.data?.message || "An unknown error occurred.");
        }
    };

    const handleClose = () => {
        reset();
        setUpdateDialogOpen(false);
    };

    if (isLoading) return <p className="text-center py-12">Loading...</p>;

    return (
        <BaseDialog
            open={updateDialogOpen}
            setOpen={setUpdateDialogOpen}
            title="Update Portfolio Project"
            description="Update consulting project to your portfolio"
            maxWidth="max-w-2xl"
        >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 px-2">
                {/* Project Title */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Project Title *</label>
                    <input
                        {...register("title", { required: "Project title is required" })}
                        type="text"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
                    />
                    {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
                </div>

                {/* Network */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Network / Production *</label>
                    <input
                        {...register("network", { required: "Network/Production is required" })}
                        type="text"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
                    />
                    {errors.network && <p className="mt-1 text-sm text-red-600">{errors.network.message}</p>}
                </div>

                {/* Year and Role */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                        <input
                            {...register("year")}
                            type="text"
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
                        <input
                            {...register("role", { required: "Role is required" })}
                            type="text"
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
                        />
                        {errors.role && <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>}
                    </div>
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                    <textarea
                        {...register("description", { required: "Description is required" })}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg transition-colors resize-none bg-gray-50 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
                </div>

                {/* Image */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Project Image</label>

                    <label
                        htmlFor="image-upload"
                        className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed 
        rounded-lg cursor-pointer hover:border-blue-600"
                    >
                        <div className="space-y-1 text-center">
                            {imageFile ? (
                                <div className="flex flex-col items-center">
                                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                                    <p className="text-sm text-gray-900 font-medium">{imageFile.name}</p>
                                    <p className="text-xs text-gray-500">
                                        {(imageFile.size / 1024 / 1024).toFixed(2)} MB
                                    </p>
                                </div>
                            ) : (
                                <>
                                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                                    <div className="flex text-sm text-gray-600 justify-center">
                                        <span className="text-blue-600">Upload a file</span>
                                        <p className="pl-1">or drag & drop</p>
                                    </div>
                                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                </>
                            )}
                        </div>

                        {/* Hidden Input */}
                        <input
                            id="image-upload"
                            type="file"
                            className="sr-only"
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                    </label>
                </div>


                {/* Actions */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                    <button type="button" onClick={handleClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">Cancel</button>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 cursor-pointer">{isSubmitting ? "Saving..." : "Save Project"}</button>
                </div>
            </form>
        </BaseDialog>
    );
};

export default UpdatePortfolioDialog;
