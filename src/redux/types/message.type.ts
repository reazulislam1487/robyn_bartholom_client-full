export interface Email {
  _id: string;
  to: string;
  subject: string;
  text: string;
  fullName: string;
  replyTo: string;
  replies: unknown[]; // can be refined if replies have a structure
  read: boolean;
  sentAt: string; 
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface EmailMeta {
  limit: number;
}

export interface EmailData {
  meta: EmailMeta;
  data: Email[];
}

export interface EmailsResponse {
  success: boolean;
  message: string;
  data: EmailData;
  meta: null;
}
