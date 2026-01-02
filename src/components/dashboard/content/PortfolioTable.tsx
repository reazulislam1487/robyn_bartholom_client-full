/* eslint-disable @typescript-eslint/no-explicit-any */
import { Plus, SquarePen, Trash2 } from "lucide-react";
import { useState } from "react";
import AddPortfolioDialog from "./AddPortfolioDialog";
import { useGetAllPortfoliosQuery, usePortfolioDeleteMutation } from "@/redux/features/portfolio/portfolio.api";
import { AppPagination } from "@/components/AppPagination";
import Loader from "@/components/Loader";
import UpdatePortfolioDialog from "./UpdatePortfolioDialog";
import { toast } from "sonner";

const PortfolioTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { data: response, isLoading } = useGetAllPortfoliosQuery({
    page: currentPage,
    limit: itemsPerPage,
  });

  const [portfolioDelete] = usePortfolioDeleteMutation();

  // Dialog states
  const [open, setOpen] = useState(false);
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);

  // Selected portfolio ID for update
  const [selectedPortfolioId, setSelectedPortfolioId] = useState<string>("");

  // Portfolio data & pagination
  const portfolioData = response?.data?.data || [];
  const pagination = response?.data?.pagination || {
    total: 0,
    page: 1,
    limit: itemsPerPage,
    totalPages: 1,
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await portfolioDelete(id).unwrap();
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
    <div>
      <div className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Portfolio Items</h2>

          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-sm transition cursor-pointer w-full sm:w-auto justify-center"
          >
            <Plus className="w-4 h-4" /> Add Project
          </button>
        </div>

        {/* Table */}
        <div className="hidden md:block">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-800 uppercase">Project Title</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-800 uppercase">Network</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-800 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-800 uppercase">Year</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-800 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-800 uppercase">Action</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {portfolioData.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-900">{item.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.network}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.role}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.year}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${item.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                        }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {/* UPDATE BUTTON */}
                      <button
                        onClick={() => {
                          setSelectedPortfolioId(item._id);
                          setUpdateDialogOpen(true);
                        }}
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="Edit"
                      >
                        <SquarePen className="w-5 h-5 text-gray-900" />
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Loader */}
        {isLoading && (
          <div className="text-center py-12">
            <Loader />
          </div>
        )}

        {/* ADD DIALOG */}
        {open && <AddPortfolioDialog open={open} setOpen={setOpen} />}

        {/* UPDATE DIALOG */}
        {updateDialogOpen && selectedPortfolioId && (
          <UpdatePortfolioDialog
            portfolioId={selectedPortfolioId}
            updateDialogOpen={updateDialogOpen}
            setUpdateDialogOpen={setUpdateDialogOpen}
          />
        )}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="mt-8">
          <AppPagination
            currentPage={pagination.page}
            onPageChange={setCurrentPage}
            totalPages={pagination.totalPages}
            totalItems={pagination.total}
            itemsPerPage={pagination.limit}
          />
        </div>
      )}
    </div>
  );
};

export default PortfolioTable;
