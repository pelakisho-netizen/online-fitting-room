export interface ImageFile {
  file: File;
  preview: string;
}

export interface GeneratedImage {
  id: string;
  src: string;
  prompt: string;
}
