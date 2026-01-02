export interface BookingResponse {
  success: boolean;
  message: string;
}

export type ConsultationRequest = {
  fullName: string;
  email: string;
  company?: string;
  consultationType: string;
  preferredDate:Date | string;
  preferredTime: string;
  additionalInfo?: string;

};

export type ConsultationResponse = {
  fullName: string;
  email: string;
  company?: string;
  consultationType?: string;
  preferredDate?: string;
  preferredTime?: string;
  additionalInfo?: string;
  status?: string;
  _id?: string;
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
  id?: string;
};
