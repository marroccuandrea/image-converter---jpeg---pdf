
export enum ConversionMode {
  JPEG_TO_PDF = 'jpeg-to-pdf',
  PDF_TO_JPEG = 'pdf-to-jpeg',
}

export interface ConvertedFile {
    url: string;
    filename: string;
}
