/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ContactPayload {
  attorneyName: string;
  firm: string;
  email: string;
  phone: string;
  caseType: string;
  retainerInterest: string;
  briefCaseSummary: string;
  agreementChecked: boolean;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}

// all get email 
export type Email = {
  _id: string;
  to: string;
  subject: string;
  text: string;
  fullName: string;
  replyTo: string;
  replies: any[]; // You can replace `any` if you know the structure of replies
  read: boolean;
  sentAt: string; // ISO date string
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  __v: number;
};

export type EmailsData = {
  data: Email[];
};

export type EmailsResponse = {
  success: boolean;
  message: string;
  data: EmailsData;
  meta: null;
};
