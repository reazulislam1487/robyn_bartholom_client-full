/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Image as ImageIcon } from "lucide-react";
import BaseDialog from "@/common/BaseDialog";
import { useBlogUpdateMutation, useGetSingelBlogQuery } from "@/redux/features/blog/blog.api";
import { toast } from "sonner";

interface BlogpostFormData {
    title: string;
    category?: string;
    readTime: string;
    excerpt: string;
    content: string;
    image?: File;
    status?: string;
}

interface UpdateBlogDialogProps {
    blogId: string;
    updateDialogOpen: boolean;
    setUpdateDialogOpen: (open: boolean) => void;
}

const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = (error) => reject(error);
    });

const UpdateBlogpostDialog: React.FC<UpdateBlogDialogProps> = ({
    updateDialogOpen,
    setUpdateDialogOpen,
    blogId
}) => {

    const { data: blogs } = useGetSingelBlogQuery(blogId);
    const [updateBlog] = useBlogUpdateMutation();
    const blogData = blogs?.data;

    const {
        register,
        handleSubmit,
        formState: { isSubmitting },
        reset,
        setValue,
        watch,
    } = useForm<BlogpostFormData>({
        defaultValues: {
            title: "",
            category: "",
            readTime: "",
            excerpt: "",
            content: "",
            status: "published",
        },
    });

    const imageFile = watch("image");

    // Load existing blog data
    useEffect(() => {
        if (blogData) {
            reset({
                title: blogData.title,
                category: blogData.category,
                readTime: blogData.readTime,
                excerpt: blogData.excerpt,
                content: blogData.content,
                status: "published",
            });
        }
    }, [blogData, reset]);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) setValue("image", file);
    };

    const onSubmit = async (formValues: BlogpostFormData) => {
        try {
            let imageString = "";

            if (formValues.image) {
                imageString = await fileToBase64(formValues.image);
            }

            const data = {
                title: formValues.title,
                category: formValues.category,
                readTime: formValues.readTime,
                excerpt: formValues.excerpt,
                content: formValues.content,
                status: "published",
            };

            const formData = new FormData();
            formData.append("data", JSON.stringify(data));
            formData.append("image", imageString);

            const res = await updateBlog({
                id: blogId,
                data: formData,
            }).unwrap();

            if (res.success) {
                toast.success(res.message);
                setUpdateDialogOpen(false);
                reset();
            }
        } catch (error: any) {
            toast.error(error?.data?.message || "Something went wrong.");
        }
    };

    return (
        <BaseDialog
            open={updateDialogOpen}
            setOpen={setUpdateDialogOpen}
            title="Update Blog Post"
            description="Edit your blog content and save changes"
            maxWidth="max-w-2xl"
        >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 px-2">

                {/* Title */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Post Title <span className="text-red-500">*</span>
                    </label>
                    <input
                        {...register("title")}
                        type="text"
                        placeholder="Enter post title"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm bg-gray-50 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                </div>

                {/* Category & Read Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <input
                            {...register("category")}
                            type="text"
                            placeholder="Enter category"
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm bg-gray-50 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Read Time <span className="text-red-500">*</span>
                        </label>
                        <input
                            {...register("readTime")}
                            type="text"
                            placeholder="e.g., 5 min read"
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm bg-gray-50 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                        />
                    </div>
                </div>

                {/* Excerpt */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Excerpt <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        {...register("excerpt")}
                        rows={3}
                        placeholder="Brief summary..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                </div>

                {/* Content */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Content <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        {...register("content")}
                        rows={5}
                        placeholder="Write full content..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                </div>

                {/* Image Upload */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Post Image</label>

                    <label
                        htmlFor="image-upload"
                        className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer hover:border-blue-600"
                    >
                        <div className="text-center space-y-1">
                            {imageFile ? (
                                <div>
                                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                                    <p className="text-sm font-medium">{imageFile.name}</p>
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


                {/* Submit Button */}
                <div className="flex justify-end pt-4 border-t border-gray-200">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
                    >
                        {isSubmitting ? "Updating..." : "Update Post"}
                    </button>
                </div>
            </form>
        </BaseDialog>
    );
};

export default UpdateBlogpostDialog;
