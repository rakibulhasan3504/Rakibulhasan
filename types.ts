
export enum Page {
  HOME = 'home',
  PIPE = 'pipe',
  PRINT = 'print',
  MIXER = 'mixer',
  PROFILE = 'profile'
}

export interface PDFFile {
  id: Page;
  title: string;
  fileName: string;
  icon: string;
}
