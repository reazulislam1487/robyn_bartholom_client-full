/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, ChangeEvent } from "react";
import { Search, Eye, Trash2, CircleCheckBig } from "lucide-react";
import DashboardHeading from "@/common/DashboardHeading";
import { Rating } from "@smastrom/react-rating";
import DashboardReviewDialog from "@/components/dashboard/dashboardReview/DashboardReviewDialog";
import { useDeleteReviewsMutation, useGetReviewsQuery, useReviewsApprovedStatusMutation } from "@/redux/features/reviews/review.api";
import { Review } from "@/redux/types/review.type";
import { AppPagination } from "@/components/AppPagination";
import Loader from "@/components/Loader";
import { toast } from "sonner";

const DashboardReviews = () => {
    const [updateStatus] = useReviewsApprovedStatusMutation();
    const [deleteItem] = useDeleteReviewsMutation();
    const [currentPage, setCurrentPage] = useState(1);
    const [activeTab, setActiveTab] = useState<"all" | Review["status"]>("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [open, setOpen] = useState(false);
    const [review, setReview] = useState<Review | null>(null);

    const itemsPerPage = 10;

    // Fetch backend data
    const { data: reviewsData, isLoading } = useGetReviewsQuery({
        page: currentPage,
        limit: itemsPerPage,
    });

    const allReviews = reviewsData?.data.data || [];
    const totalPages = reviewsData?.data.pagination?.totalPages || 1;

    // Count reviews for tabs (current page)
    const tabCounts = {
        all: allReviews.length,
        pending: allReviews.filter((r) => r.status === "pending").length,
        approved: allReviews.filter((r) => r.status === "approved").length,
        rejected: allReviews.filter((r) => r.status === "rejected").length,
    };

    // Filter reviews manually based on tab and search
    const filteredReviews = allReviews.filter((r) => {
        const matchesTab = activeTab === "all" ? true : r.status === activeTab;
        const matchesSearch =
            r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.role.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTab && matchesSearch;
    });

    const handlePageChange = (page: number) => setCurrentPage(page);

    const getStatusColor = (status: Review["status"]): string => {
        switch (status) {
            case "pending":
                return "bg-yellow-100 text-yellow-700";
            case "approved":
                return "bg-blue-100 text-blue-700";
            case "rejected":
                return "bg-red-100 text-red-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    const handleAccepted = async (id: string) => {
        try {
            const res = await updateStatus(id).unwrap();
            // console.log(res);
            if (res.success) {
                toast.success(res.message);
            }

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

        } catch (error: any) {
            console.log(error);
            toast.error(error?.data?.message || "An unknown error occurred.");
        }
    }

    if (isLoading) return <Loader />;

    return (
        <div className="min-h-screen">
            <DashboardHeading
                title="Reviews Management"
                description="Moderate and manage client reviews"
            />

            {/* Search + Filter */}
            <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by name or role..."
                            value={searchQuery}
                            onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                setSearchQuery(e.target.value)
                            }
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                        />
                    </div>
                    {/* <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                        <Filter className="w-4 h-4" /> Filters
                    </button> */}
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-t-xl shadow-sm overflow-hidden">
                <div className="border-b border-gray-200 px-4 py-3">
                    <div className="overflow-x-auto scrollbar-hide">
                        <div className="bg-[#ECECF0] grid grid-cols-2 md:flex md:flex-row rounded-xl md:rounded-full p-2 md:p-1 gap-2 w-fit">
                            {(["all", "pending", "approved", "rejected"] as const).map(
                                (tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${activeTab === tab
                                            ? "bg-white text-black shadow-sm"
                                            : "text-gray-600 hover:bg-gray-200"
                                            }`}
                                    >
                                        {tab.charAt(0).toUpperCase() +
                                            tab.slice(1)} ({tabCounts[tab]})
                                    </button>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Reviews Table / Cards */}
            <div className="bg-white rounded-b-xl shadow-sm overflow-hidden">
                {/* Desktop Table */}
                <div className="hidden lg:block overflow-x-auto">
                    <div className="rounded-b-xl overflow-hidden border border-gray-200 border-t-0">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                                        Reviewer
                                    </th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                                        Rating
                                    </th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                                        Review
                                    </th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredReviews.map((r) => (
                                    <tr key={r._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-gray-900">{r.name}</p>
                                            <p className="text-xs text-gray-500">{r.role}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Rating value={r.rating} style={{ maxWidth: 100 }} readOnly />
                                        </td>
                                        <td
                                            className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate"
                                            title={r.yourReview}
                                        >
                                            {r.yourReview}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(
                                                    r.status
                                                )}`}
                                            >
                                                {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => {
                                                        setReview(r);
                                                        setOpen(true);
                                                    }}
                                                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                                                    title="View"
                                                >
                                                    <Eye className="w-5 h-5 text-gray-600" />
                                                </button>
                                                {r.status === "pending" && (
                                                    <>
                                                        <button
                                                            onClick={() => handleAccepted(r._id)}
                                                            className="p-2 hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
                                                            title="Approve"
                                                        >
                                                            <CircleCheckBig className="w-5 h-5 text-green-600 cursor-pointer" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(r._id)}
                                                            className="p-2 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                                            title="Decline"
                                                        >
                                                            <Trash2 className="w-5 h-5 text-red-600 cursor-pointer" />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Mobile Cards */}
                <div className="lg:hidden">
                    {filteredReviews.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500 text-sm">No reviews found</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-200">
                            {filteredReviews.map((r) => (
                                <div key={r._id} className="p-5 hover:bg-gray-50 transition-colors">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-base font-semibold text-gray-900 truncate">
                                                {r.name}
                                            </h3>
                                            <p className="text-xs text-gray-500 truncate mt-0.5">{r.role}</p>
                                        </div>
                                        <span
                                            className={`ml-2 inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${getStatusColor(
                                                r.status
                                            )}`}
                                        >
                                            {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                                        </span>
                                    </div>
                                    <div className="mb-3">
                                        <Rating value={r.rating} style={{ maxWidth: 110 }} readOnly />
                                    </div>
                                    <p
                                        className="text-sm text-gray-600 mb-4 line-clamp-3"
                                        title={r.yourReview}
                                    >
                                        {r.yourReview}
                                    </p>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                setReview(r);
                                                setOpen(true);
                                            }}
                                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
                                        >
                                            <Eye className="w-4 h-4" /> View
                                        </button>
                                        {r.status === "pending" && (
                                            <>
                                                <button
                                                    className="p-2.5 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                                                    title="Approve"
                                                >
                                                    <CircleCheckBig className="w-4 h-4" />
                                                </button>
                                                <button
                                                    className="p-2.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                                                    title="Reject"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Pagination (backend-driven) */}
            <div className="mt-6 md:mt-8">
                <AppPagination
                    currentPage={currentPage}
                    onPageChange={handlePageChange}
                    totalPages={totalPages}
                />
            </div>

            {/* Review Dialog */}
            {open && review && (
                <DashboardReviewDialog open={open} setOpen={setOpen} review={review} />
            )}
        </div>
    );
};

export default DashboardReviews;
