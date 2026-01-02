export type TBlog = {
  _id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  content: string;
  status: "published" | "draft" | string;
  imageUrl: string;
  publicId: string;
  createdAt: string;
  __v: number;
};

export type TBlogResponse = {
  data: TBlog[];
};

// single blog type 
export interface Blog {
  _id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  content: string;
  status: "draft" | "published" | string; // in case status may vary
  imageUrl: string;
  publicId: string;
  createdAt: string; // ISO date string
  __v: number;
}

export interface GetBlogResponse {
  success: boolean;
  message: string;
  data: Blog | null;
}
