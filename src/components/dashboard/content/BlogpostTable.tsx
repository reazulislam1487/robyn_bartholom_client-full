/* eslint-disable @typescript-eslint/no-explicit-any */
import { Plus, SquarePen, Trash2 } from "lucide-react";
import { useState } from "react";
import AddBlogpostDialog from "./AddBlogpostDialog";
import { useDeleteBlogMutation, useGetAllBlogsQuery } from "@/redux/features/blog/blog.api";
import { AppPagination } from "@/components/AppPagination";
import Loader from "@/components/Loader";
import { toast } from "sonner";
import UpdateBlogpostDialog from "./UpdateBlogPostDialog";

const BlogpostTable = () => {
  const { data: allBlogData } = useGetAllBlogsQuery(undefined);
  const [deleteBlog] = useDeleteBlogMutation();
  const [open, setOpen] = useState(false);
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);

  const blogData = allBlogData?.data || [];

  const [selectedBlogId, setSelectedBlogId] = useState<string>("");

  // --- Manual Pagination ---
  const itemsPerPage = 10; // adjust how many items per page
  const [currentPage, setCurrentPage] = useState(1);

  const totalItems = blogData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const paginatedData = blogData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleDelete = async (id: string) => {
    try {
      const res = await deleteBlog(id).unwrap();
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
          <h2 className="text-lg font-semibold text-gray-800">Blogposts</h2>
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-sm transition cursor-pointer w-full sm:w-auto justify-center"
          >
            <Plus className="w-4 h-4" /> New Post
          </button>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-800 uppercase">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-800 uppercase">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-800 uppercase">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-800 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-800 uppercase">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedData.map((post) => (
                <tr key={post._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-900">{post.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{post.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {new Date(post.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${post.status === "Published"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                        }`}
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          setSelectedBlogId(post._id);
                          setUpdateDialogOpen(true);
                        }}
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="Edit"
                      >
                        <SquarePen className="w-5 h-5 text-gray-900" />
                      </button>
                      <button
                        onClick={() => handleDelete(post._id)}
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

        {/* Mobile Cards */}
        <div className="block md:hidden">
          <div className="p-4 space-y-4">
            {paginatedData.map((post) => (
              <div key={post._id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-gray-900 text-base">{post.title}</h3>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${post.status === "Published"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                      }`}
                  >
                    {post.status}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span className="font-medium">Category:</span>
                    <span>{post.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Date:</span>
                    <span>{new Date(post.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}</span>
                  </div>
                </div>

                <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setSelectedBlogId(post._id);
                      setUpdateDialogOpen(true);
                    }}
                    className="flex items-center gap-1 p-2 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer text-sm"
                    title="Edit"
                  >
                    <SquarePen className="w-4 h-4 text-gray-900" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(post._id)}
                    className="flex items-center gap-1 p-2 hover:bg-red-50 rounded-lg transition-colors cursor-pointer text-sm"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {blogData.length === 0 && (
          <div className="text-center py-12">
            <Loader />
          </div>
        )}

        {open && <AddBlogpostDialog open={open} setOpen={setOpen} />}
        {/* UPDATE DIALOG */}
        {updateDialogOpen && selectedBlogId && (
          <UpdateBlogpostDialog
            blogId={selectedBlogId}
            updateDialogOpen={updateDialogOpen}
            setUpdateDialogOpen={setUpdateDialogOpen}
          />
        )}
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8">
          <AppPagination
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
          />
        </div>
      )}
    </div>
  );
};

export default BlogpostTable;
