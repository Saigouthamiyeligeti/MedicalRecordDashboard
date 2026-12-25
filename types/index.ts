export interface UserProfile {
  fullName: string;
  email: string;
  gender?: string;
  phoneNumber?: string;
  profileImageUrl?: string;
}

export interface MedicalFile {
  id: number;
  fileName: string;
  fileType: string;
  fileUrl: string;
  createdAt: string;
}
