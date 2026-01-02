/* eslint-disable @typescript-eslint/no-explicit-any */
import BaseDialog from "@/common/BaseDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDeleteReviewsMutation, useReviewsApprovedStatusMutation, useReviewsRejectedStatusMutation } from "@/redux/features/reviews/review.api";
import { Review } from "@/redux/types/review.type";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { Trash, X, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface DashboardReviewDialogProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    review: Review;
}

const DashboardReviewDialog = ({ open, setOpen, review }: DashboardReviewDialogProps) => {
    const [updateStatus] = useReviewsApprovedStatusMutation();
    const [deleteItem] = useDeleteReviewsMutation();
    const [updateRejected] = useReviewsRejectedStatusMutation();

    const formatFullDateTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        });
    };


    const handleRejected = async (id: string) => {
        try {
            const res = await updateRejected(id).unwrap();
            // console.log(res);
            if (res.success) {
                toast.success(res.message);
            }
            setOpen(false);

        } catch (error: any) {
            console.log(error);
            toast.error(error?.data?.message || "An unknown error occurred.");
        }
    }

     const handleAccepted = async (id: string) => {
        try {
            const res = await updateStatus(id).unwrap();
            // console.log(res);
            if (res.success) {
                toast.success(res.message);
            }
             setOpen(false);

        } catch (error: any) {
            console.log(error);
            toast.error(error?.data?.message || "An unknown error occurred.");
        }
    }
    const handleDelete = async (id: string) => {
        try {
            const res = await deleteItem(id).unwrap();
            // console.log(res);
            if (res.success) {
                toast.success(res.message);
            }
             setOpen(false);

        } catch (error: any) {
            console.log(error);
            toast.error(error?.data?.message || "An unknown error occurred.");
        }
    }

    return (
        <BaseDialog
            open={open}
            setOpen={setOpen}
            title="Review Details"
            description="Review and moderate client feedback"
            maxWidth="max-w-xl"
        >
            {/* Review Info Section */}
            <div className="flex flex-col md:flex-row justify-between gap-5 border-b border-gray-100 pb-4">
                {/* Left Column */}
                <div className="space-y-3">
                    <div>
                        <p className="text-pcolor-gray text-sm">Reviewer Name</p>
                        <p className="text-gray-900 font-medium">{review.name}</p>
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Role / Position</p>
                        <p className="text-gray-900">{review?.role}</p>
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Consultation Rating</p>
                        <div className="flex items-center gap-2">
                            <Rating
                                style={{ maxWidth: 120 }}
                                value={review.rating}
                                readOnly
                            />
                            <span className="text-gray-600 text-sm">({review.rating})</span>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-3">
                    <div>
                        <p className="text-gray-500 text-sm">Email</p>
                        <p className="text-gray-900 text-sm">{review?.email}</p>
                    </div>
                </div>
            </div>

            {/* Message Section */}
            <div className="mt-5 space-y-2">
                <p className="text-gray-500 text-sm">Message</p>
                <div className="bg-gray-50 rounded-md p-3 text-gray-800 text-sm leading-relaxed max-h-40 overflow-y-auto">
                    {review.yourReview || "No message provided."}
                </div>
                <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-sm">Status</p>
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-2 w-full">
                            <Badge className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-md">
                                {review.status || "Pending"}
                            </Badge>
                            <p className="text-sm text-gray-500 text-end">Submitted on {formatFullDateTime(review.createdAt)}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end items-center gap-3 pt-6 border-t border-gray-100">
                <Button
                    onClick={() => handleRejected(review._id)}
                    variant="outline"
                    className="border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600 flex items-center gap-2 cursor-pointer"
                >
                    <X className="w-4 h-4" /> Reject
                </Button>
                <Button
                    onClick={() => handleAccepted(review._id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 cursor-pointer"
                >
                    <CheckCircle className="w-4 h-4" /> Approve
                </Button>
                <Button
                    onClick={() => handleDelete(review._id)}
                    variant="outline"
                    className="border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600 flex items-center gap-2 cursor-pointer"
                >
                    <Trash className="w-4 h-4" /> Delete
                </Button>
            </div>
        </BaseDialog>
    );
};

export default DashboardReviewDialog;
