export interface LeaderDraft {
  fullName: string;
  designation: string;
  department?: string;
  credentials?: string;
  shortBio?: string;
  fullBio?: string;
  linkedinUrl?: string;
  displayOrder: number;
  photo?: { id: number; url: string; name?: string } | number | null;
}
