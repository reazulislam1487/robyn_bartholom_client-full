/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Image as ImageIcon } from "lucide-react";
import BaseDialog from "@/common/BaseDialog";
import { useBlogCreateMutation } from "@/redux/features/blog/blog.api";
import { toast } from "sonner";

// Zod validation schema for Blog Post
const blogpostFormSchema = z.object({
    title: z.string().min(1, "Post title is required"),
    category: z.string().optional(),
    readTime: z.string().min(1, "Read time is required"),
    excerpt: z.string().min(10, "Excerpt must be at least 10 characters"),
    content: z.string().min(20, "Content must be at least 20 characters"),
    image: z.instanceof(File).optional(),
    status: z.string(),
});

type BlogpostFormData = z.infer<typeof blogpostFormSchema>;

interface AddBlogpostDialogProps {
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

const AddBlogpostDialog: React.FC<AddBlogpostDialogProps> = ({ open, setOpen }) => {
    const [createBlog] = useBlogCreateMutation();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
        setValue,
        watch,
        trigger,
    } = useForm<BlogpostFormData>({
        resolver: zodResolver(blogpostFormSchema),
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

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) setValue("image", file);
    };

    const submitForm = async (items: BlogpostFormData, status: "draft" | "published") => {
        try {
            let imageString = "";
            if (items.image) {
                imageString = await fileToBase64(items.image);
            }
            const { title, category, readTime, excerpt, content } = items;
            const data = { title, category, readTime, excerpt, content, status };

            const formData = new FormData();
            formData.append("data", JSON.stringify(data));
            formData.append("image", imageString);

            const res = await createBlog(formData).unwrap();
            if (res.success === true) {
                toast.success(res.message);
            }
            reset();
            setOpen(false);
        } catch (error: any) {
            toast.error(error?.data?.message || "An unknown error occurred.");
        }
    };

    const handlePublish = async (items: BlogpostFormData) => {
        await submitForm(items, "published");
    };

    const handleDraft = async () => {
        // Validate the form before submitting as draft
        const isValid = await trigger();
        if (!isValid) {
            toast.error("Please fill in all required fields");
            return;
        }

        // Get form values
        const formValues = {
            title: watch("title"),
            category: watch("category"),
            readTime: watch("readTime"),
            excerpt: watch("excerpt"),
            content: watch("content"),
            image: watch("image"),
            status: "draft"
        };

        await submitForm(formValues, "draft");
    };

    return (
        <BaseDialog
            open={open}
            setOpen={setOpen}
            title="Create Blog Post"
            description="Write and publish a new blog article"
            maxWidth="max-w-2xl"
        >
            <form onSubmit={handleSubmit(handlePublish)} className="space-y-6 px-2">
                {/* Post Title */}
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                        Post Title <span className="text-red-500">*</span>
                    </label>
                    <input
                        {...register("title")}
                        type="text"
                        id="title"
                        placeholder="e.g., The Importance of Accuracy in Crime Storytelling"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
                    />
                    {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
                </div>

                {/* Category & Read Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                            Category
                        </label>
                        <input
                            {...register("category")}
                            type="text"
                            id="category"
                            placeholder="e.g., Industry Perspective"
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
                        />
                    </div>
                    <div>
                        <label htmlFor="readTime" className="block text-sm font-medium text-gray-700 mb-1">
                            Read Time <span className="text-red-500">*</span>
                        </label>
                        <input
                            {...register("readTime")}
                            type="text"
                            id="readTime"
                            placeholder="e.g., 5 min read"
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
                        />
                        {errors.readTime && <p className="mt-1 text-sm text-red-600">{errors.readTime.message}</p>}
                    </div>
                </div>

                {/* Excerpt */}
                <div>
                    <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-1">
                        Excerpt <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        {...register("excerpt")}
                        id="excerpt"
                        rows={3}
                        placeholder="Brief summary of the post..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg transition-colors resize-none bg-gray-50 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {errors.excerpt && <p className="mt-1 text-sm text-red-600">{errors.excerpt.message}</p>}
                </div>

                {/* Content */}
                <div>
                    <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
                        Content <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        {...register("content")}
                        id="content"
                        rows={5}
                        placeholder="Write your full article content..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg transition-colors resize-none bg-gray-50 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {errors.content && <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>}
                </div>

                {/* Image Upload */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Post Image
                    </label>
                    <div
                        className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-blue-600 cursor-pointer"
                        onClick={() => document.getElementById('image-upload')?.click()}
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
                                        <span className="text-blue-600 font-medium hover:text-blue-500">
                                            Upload a file
                                        </span>
                                        <p className="pl-1">or drag and drop</p>
                                    </div>
                                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                </>
                            )}
                        </div>
                        <input
                            id="image-upload"
                            type="file"
                            className="sr-only"
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                    </div>
                </div>


                {/* Buttons */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                    <button
                        type="button"
                        onClick={handleDraft}
                        disabled={isSubmitting}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                        {isSubmitting ? "Saving..." : "Save as Draft"}
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                        {isSubmitting ? "Publishing..." : "Publish Post"}
                    </button>
                </div>
            </form>
        </BaseDialog>
    );
};

export default AddBlogpostDialog;