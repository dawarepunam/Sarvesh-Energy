import type { AdminMediaFile } from "@/services/admin/media.service";

export interface MediaPickerModalProps {
  open: boolean;
  title?: string;
  imagesOnly?: boolean;
  onSelect: (file: AdminMediaFile) => void;
  onClose: () => void;
}
