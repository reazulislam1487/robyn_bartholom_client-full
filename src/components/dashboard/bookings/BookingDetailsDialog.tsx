/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import BaseDialog from "@/common/BaseDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { Booking } from "@/redux/types/allBookings.type";
import { useUpdateBookingAcceptedStatusMutation, useUpdateBookingDeclinedStatusMutation } from "@/redux/features/booking/booking.api";
import { toast } from "sonner";

interface BookingDetailsDialogProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    booking: Booking;
}

const BookingDetailsDialog: React.FC<BookingDetailsDialogProps> = ({ open, setOpen, booking }) => {

    const [accepted] = useUpdateBookingAcceptedStatusMutation();
    const [declined] = useUpdateBookingDeclinedStatusMutation();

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

    const handleAccepted = async (id: string) => {
        try {
            const res = await accepted(id).unwrap();
            if (res.success) {
                toast.success(res.message);
                setOpen(false);
            }
        } catch (error: any) {
            toast.error(error?.data?.message || "Failed to update status");
        }
    };

    const handleDeclined = async (id: string) => {
        try {
            const res = await declined(id).unwrap();
            if (res.success) {
                toast.success(res.message);
                setOpen(false);
            }
        } catch (error: any) {
            toast.error(error?.data?.message || "Failed to update status");
        }
    };


    return (
        <BaseDialog
            open={open}
            setOpen={setOpen}
            title="Booking Details"
            description="Review and manage booking request"
            maxWidth="max-w-2xl"
        >
            {/* Booking Info Section */}
            <div className="flex flex-col md:flex-row justify-between gap-5 border-b border-gray-100 pb-4">
                {/* Left Column */}
                <div className="space-y-3">
                    <div>
                        <p className="text-gray-500 text-sm">Client Name</p>
                        <p className="text-gray-900 font-medium">{booking.fullName}</p>
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Email</p>
                        <p className="text-gray-900 font-medium">{booking.email}</p>
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Consultation Type</p>
                        <Badge className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-md">
                            {booking.consultationType}
                        </Badge>
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Date</p>
                        <p className="text-gray-900 font-medium">
                            {new Date(booking.createdAt).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                            })}
                        </p>
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-3">
                    <div>
                        <p className="text-gray-500 text-sm">Company</p>
                        <p className="text-gray-900 font-medium">{booking.company}</p>
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Status</p>
                        <Badge className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-md">
                            Pending
                        </Badge>
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Time Slot</p>
                        <p className="text-gray-900 font-medium">{booking.preferredTime}</p>
                    </div>
                </div>
            </div>

            {/* Message Section */}
            <div className="mt-5 space-y-2">
                <p className="text-gray-500 text-sm">Message</p>
                <div className="bg-gray-50 rounded-md p-3 text-gray-800 text-sm leading-relaxed max-h-40 overflow-y-auto">
                    {booking.additionalInfo}
                </div>
                <p className="text-xs text-gray-500">Submitted on {formatFullDateTime(booking.createdAt)}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end items-center gap-3 pt-6 border-t border-gray-100">
                <Button
                    onClick={() => handleDeclined(booking._id)}
                    variant="outline"
                    className="border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                >
                    <X className="w-4 h-4" /> Decline
                </Button>
                <Button
                    onClick={() => handleAccepted(booking._id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer">
                    Accept Booking
                </Button>
            </div>
        </BaseDialog>
    );
};

export default BookingDetailsDialog;
