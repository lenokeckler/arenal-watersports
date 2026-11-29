export interface ProfilePhotoOptionsProps {
  hasPhoto: boolean;
  onChoose: (file: File) => void;
  onRemove: () => void;
}
