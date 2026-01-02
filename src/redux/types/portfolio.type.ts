/* eslint-disable @typescript-eslint/no-explicit-any */
export interface PortfolioItem {
  _id: string;
  title: string;
  network: string;
  year: number;
  role: string;
  description: string;
  status: string;
  imageUrl: string;
  publicId: string;
  createdAt: string;
  __v: number;
}

export interface PortfolioSomeResponse {
  data: PortfolioItem[];
}

export interface PortfolioPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PortfolioResponse {
  success: boolean;
  message: string;
  data: {
    data: PortfolioItem[];
    pagination: PortfolioPagination;
  };
  meta: any;
}

// create portfoli 
export type CreatePortfolioItem = {
  title: string;
  network: string;
  year?: number;
  role: string;
  description: string;
  image?: string;
};




// get single single portfolio 
export interface PortfolioItem {
  _id: string;
  title: string;
  network: string;
  year: number;
  role: string;
  description: string;
  status: string;
  imageUrl: string;
  publicId: string;
  createdAt: string;
  __v: number;
}

export interface SinglePortfolioResponse {
  success: boolean;
  message: string;
  data: PortfolioItem;
}








// export interface PortfolioItem {
//   _id: string;
//   title: string;
//   network: string;
//   year: number;
//   role: string;
//   description: string;
//   status: string;
//   imageUrl: string;
//   publicId: string;
//   createdAt: string;
//   __v: number;
// }

// export interface PortfolioResponse {
//   data: PortfolioItem[];
//   limit?: number;
//   page?: number;
//   total?: number;
//   totalPages?: number; 
// }
