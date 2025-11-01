
export enum UploadMode {
  IMAGE = 'image',
  EMBROIDERY_FILE = 'embroidery',
  EMB_FILE = 'emb',
}

export interface ProcessingResult {
  description: string;
  primaryFormat: string;
  optionalFormats: string[];
}
