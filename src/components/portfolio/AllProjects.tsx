'use client';
import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import CommonWrapper from '@/common/CommonWrapper';
import { useGetAllPortfoliosQuery } from '@/redux/features/portfolio/portfolio.api';
import { AppPagination } from '../AppPagination';
import Loader from '../Loader';

const filterMap: Record<string, string | null> = {
  'All Projects': null,
  Television: 'television',
  Documentary: 'documentary',
  'Script Consulting': 'script consulting',
};

const AllProjects = () => {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Limit per page

  const { data: response, isLoading } = useGetAllPortfoliosQuery({
    page: currentPage,
    limit: itemsPerPage,
  });

  if (isLoading) return <Loader />;

  const portfolios = response?.data?.data || [];
  const pagination = response?.data?.pagination || {
    total: 0,
    page: 1,
    limit: itemsPerPage,
    totalPages: 1,
  };

  // Filter projects by mapped network
  const networkValue = filterMap[activeFilter];
  const filteredProjects =
    !networkValue || networkValue === 'all'
      ? portfolios
      : portfolios.filter((p) => p.network.toLowerCase() === networkValue);

  return (
    <div className="bg-white">
      {/* Filters */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <CommonWrapper>
          <div className="mx-auto py-4 md:py-6 flex flex-wrap gap-2">
            {Object.keys(filterMap).map((filter) => (
              <button
                key={filter}
                onClick={() => {
                  setActiveFilter(filter);
                  setCurrentPage(1); // Reset page when filter changes
                }}
                className={`px-3 sm:px-4 py-2 rounded-lg font-medium text-sm md:text-base cursor-pointer transition-all duration-200 ${
                  activeFilter === filter
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </CommonWrapper>
      </div>

      <CommonWrapper>
        <div className="mx-auto pt-8 pb-12 md:pt-12 md:pb-16">
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project._id}
                className="bg-white rounded-xl border border-gray-200 transition-shadow duration-300 group flex flex-col"
              >
                <div className="relative overflow-hidden rounded-t-xl">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-blue-600 text-white px-2 py-0.5 rounded-lg text-xs sm:text-sm font-semibold">
                    {project.year}
                  </div>
                </div>

                <div className="p-5 md:p-6 flex flex-col grow">
                  <div className="mb-4">
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-md text-xs font-medium uppercase">
                      {project.network}
                    </span>
                  </div>

                  <h3 className="text-lg font-medium text-gray-900 mb-2">{project.title}</h3>

                  <p className="text-blue-600 font-semibold text-sm mb-3">{project.role}</p>

                  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3 grow">
                    {project.description}
                  </p>

                  <a
                    href="#"
                    className="flex justify-between items-center text-gray-800 font-semibold text-base mt-auto"
                  >
                    <span className="hover:text-blue-600 transition-colors">Learn More</span>
                    <ExternalLink className="w-5 h-5 text-gray-500 hover:text-blue-600 transition-colors" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* No projects found */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16 md:py-20">
              <p className="text-gray-500 text-lg">No projects found in this category.</p>
            </div>
          )}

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
      </CommonWrapper>
    </div>
  );
};

export default AllProjects;
