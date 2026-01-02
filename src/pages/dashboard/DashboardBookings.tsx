/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, ChangeEvent, useEffect, useRef } from "react";
import { Search, Filter, Eye, CircleCheckBig, CircleX } from "lucide-react";
import DashboardHeading from "@/common/DashboardHeading";
import BookingDetailsDialog from "@/components/dashboard/bookings/BookingDetailsDialog";
import {
  useDeleteBookingMutation,
  useGetAllBookingsQuery,
  useUpdateBookingCompletedStatusMutation,
} from "@/redux/features/booking/booking.api";
import { Booking } from "@/redux/types/allBookings.type";
import Loader from "@/components/Loader";
import { AppPagination } from "@/components/AppPagination";
import { toast } from "sonner";

const itemsPerPage = 10;

// Custom hook for dropdown functionality
const useDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleScroll = () => {
      setIsOpen(false);
    };

    // Add event listeners
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll, true);

    // Cleanup
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, []);

  return { isOpen, setIsOpen, dropdownRef };
};

const DashboardBookings = () => {
  const [activeTab, setActiveTab] = useState<"all" | Booking["status"]>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<Booking | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Use the custom dropdown hook
  const {
    isOpen: showFilterDropdown,
    setIsOpen: setShowFilterDropdown,
    dropdownRef,
  } = useDropdown();

  const { data, isLoading } = useGetAllBookingsQuery({
    page: currentPage,
    limit: itemsPerPage,
  });
  const [deleteItem] = useDeleteBookingMutation();
  const [updateStatus] = useUpdateBookingCompletedStatusMutation();

  const bookings = data?.data?.data || [];
  const pagination = data?.data?.meta || {
    totalPages: 1,
    currentPage: 1,
    totalDocuments: 0,
    limit: itemsPerPage,
  };

  // === Utility Functions ===
  const getStatusColor = (
    status: Booking["status"]
  ): { bg: string; text: string } => {
    switch (status) {
      case "pending":
        return { bg: "bg-[#FEF9C2]", text: "text-[#A65F00]" };
      case "accepted":
        return { bg: "bg-[#DBEAFE]", text: "text-[#1447E6]" };
      case "completed":
        return { bg: "bg-[#DCFCE7]", text: "text-[#008236]" };
      case "decline":
        return { bg: "bg-[#FFE2E2]", text: "text-[#C10007]" };
      default:
        return { bg: "bg-gray-100", text: "text-gray-700" };
    }
  };

  const getStatusLabel = (status: Booking["status"]): string =>
    status.charAt(0).toUpperCase() + status.slice(1);

  const filterBookings = (): Booking[] => {
    let filtered = bookings;

    if (activeTab !== "all")
      filtered = filtered.filter((b) => b.status === activeTab);

    if (searchQuery) {
      filtered = filtered.filter(
        (b) =>
          b.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.consultationType.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const getTabCount = (status: "all" | Booking["status"]): number => {
    if (status === "all") return bookings.length;
    return bookings.filter((b) => b.status === status).length;
  };

  const filteredBookings = filterBookings();

  const handleCompleted = async (id: string) => {
    try {
      const res = await updateStatus(id).unwrap();
      if (res.success) {
        toast.success(res.message);
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update status");
    }
  };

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
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen">
      <DashboardHeading
        title="Bookings Management"
        description="Manage consultation requests and appointments"
      />

      {/* Search & Filter */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 relative">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name, company, or type..."
              value={searchQuery}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setSearchQuery(e.target.value)
              }
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
            />
          </div>

          {/* FILTER BUTTON */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium cursor-pointer"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>

            {/* ▶ FILTER DROPDOWN */}
            {showFilterDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-lg z-50">
                {["all", "pending", "accepted", "completed", "decline"].map(
                  (status) => (
                    <button
                      key={status}
                      onClick={() => {
                        setActiveTab(status as "all" | Booking["status"]);
                        setShowFilterDropdown(false);
                      }}
                      className={`block w-full text-left px-4 py-3 text-sm hover:bg-gray-50 cursor-pointer transition-colors ${
                        activeTab === status
                          ? "font-semibold text-blue-600 bg-blue-50"
                          : "text-gray-700"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>
                          {status === "all"
                            ? "All Bookings"
                            : getStatusLabel(status as Booking["status"])}
                        </span>
                        {status !== "all" && (
                          <span
                            className={`inline-flex px-2 py-0.5 text-xs rounded-full ${
                              getStatusColor(status as Booking["status"]).bg
                            } ${
                              getStatusColor(status as Booking["status"]).text
                            }`}
                          >
                            {getTabCount(status as Booking["status"])}
                          </span>
                        )}
                      </div>
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-t-xl shadow overflow-hidden">
        <div className="border-b border-gray-200 px-4 py-3">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="bg-[#ECECF0] grid grid-cols-2 md:flex md:flex-row rounded-xl md:rounded-full p-2 md:p-1 gap-2 w-fit">
              {[
                "all",
                ...Array.from(new Set(bookings.map((b) => b.status))),
              ].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as "all" | Booking["status"])}
                  className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                    activeTab === tab
                      ? "bg-white text-black shadow-sm"
                      : "text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {tab === "all"
                    ? "All"
                    : getStatusLabel(tab as Booking["status"])}{" "}
                  ({getTabCount(tab as "all" | Booking["status"])})
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <div className="overflow-hidden border border-gray-200 rounded-b-xl">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredBookings.map((booking) => {
                const statusColors = getStatusColor(booking.status);
                return (
                  <tr
                    key={booking._id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">
                        {booking.fullName}
                      </div>
                      <div className="text-sm text-gray-500 truncate max-w-xs">
                        {booking.email}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {booking.company}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {booking.consultationType}
                    </td>
                    <td className="px-6 py-4">
                      {new Date(booking.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                      <div className="text-sm text-gray-500">
                        {booking.preferredTime}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${statusColors.bg} ${statusColors.text}`}
                      >
                        {getStatusLabel(booking.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setView(booking);
                            setOpen(true);
                          }}
                          className="p-2 cursor-pointer hover:bg-gray-200 rounded-lg transition-colors"
                          title="View"
                        >
                          <Eye className="w-5 h-5 text-gray-600" />
                        </button>

                        {booking.status === "pending" && (
                          <>
                            <button
                              onClick={() => handleCompleted(booking._id)}
                              className="p-2 hover:bg-green-100 rounded-lg transition-colors cursor-pointer"
                              title="Complete"
                            >
                              <CircleCheckBig className="w-5 h-5 text-green-600" />
                            </button>
                            <button
                              onClick={() => handleDelete(booking._id)}
                              className="p-2 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                              title="Delete"
                            >
                              <CircleX className="w-5 h-5 text-red-600" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden divide-y divide-gray-200">
        {filteredBookings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-sm">No bookings found</p>
          </div>
        ) : (
          filteredBookings.map((booking) => {
            const statusColors = getStatusColor(booking.status);
            return (
              <div
                key={booking._id}
                className="p-5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-gray-900 truncate">
                      {booking.fullName}
                    </h3>
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {booking.email}
                    </p>
                  </div>
                  <span
                    className={`ml-2 inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${statusColors.bg} ${statusColors.text}`}
                  >
                    {getStatusLabel(booking.status)}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Company</span>
                    <span className="font-medium text-gray-900 truncate max-w-[60%] text-right">
                      {booking.company}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Type</span>
                    <span className="font-medium text-gray-900">
                      {booking.consultationType}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date</span>
                    <span className="font-medium text-gray-900">
                      {new Date(booking.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Time</span>
                    <span className="font-medium text-gray-900">
                      {booking.preferredTime}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setView(booking);
                      setOpen(true);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 cursor-pointer transition-colors"
                  >
                    <Eye className="w-4 h-4" /> View
                  </button>

                  {booking.status === "pending" && (
                    <>
                      <button
                        onClick={() => handleCompleted(booking._id)}
                        className="p-2.5 cursor-pointer bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                        title="Accept"
                      >
                        <CircleCheckBig className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDelete(booking._id)}
                        className="p-2.5 cursor-pointer bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                        title="Decline"
                      >
                        <CircleX className="w-4 h-4 text-red-600" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pagination - Only show when total items exceed itemsPerPage */}
      {(pagination.totalDocuments ?? 0) > itemsPerPage && (
        <div className="mt-8">
          <AppPagination
            currentPage={currentPage}
            onPageChange={(page) => setCurrentPage(page)}
            totalPages={pagination.totalPages}
            totalItems={pagination.totalDocuments}
            itemsPerPage={pagination.limit}
          />
        </div>
      )}

      {open && view && (
        <BookingDetailsDialog open={open} setOpen={setOpen} booking={view} />
      )}
    </div>
  );
};

export default DashboardBookings;
