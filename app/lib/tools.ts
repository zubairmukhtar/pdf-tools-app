import {
  Combine,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileType,
  Grid2X2,
  Image as ImageIcon,
  LockKeyhole,
  Minimize2,
  Palette,
  RotateCcw,
  Scissors,
  Trash2,
  UnlockKeyhole,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Tool = {
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
  accept: string;
  multiple?: boolean;
};

export const tools: Tool[] = [
  { slug: "merge-pdf", name: "Merge PDF", description: "Merge multiple PDF files into a single PDF", icon: Combine, accept: "application/pdf", multiple: true },
  { slug: "rotate-pdf", name: "Rotate PDF", description: "Rotate one or all pages in your PDF", icon: RotateCcw, accept: "application/pdf" },
  { slug: "remove-pages", name: "Remove Pages", description: "Remove one or multiple pages from your PDF", icon: Trash2, accept: "application/pdf" },
  { slug: "organize-pdf", name: "Organize PDF", description: "Sort, delete and merge pages of your PDF file", icon: Grid2X2, accept: "application/pdf", multiple: true },
  { slug: "compress-pdf", name: "Compress PDF", description: "Recompress a PDF's streams and compare the file size before and after", icon: Minimize2, accept: "application/pdf" },
  { slug: "grayscale-pdf", name: "Grayscale PDF", description: "Grayscale conversion is not available in this browser version yet", icon: Palette, accept: "application/pdf" },
  { slug: "extract-pdf-pages", name: "Extract PDF Pages", description: "Get a PDF document containing only the desired pages", icon: Scissors, accept: "application/pdf" },
  { slug: "repair-pdf", name: "Repair PDF", description: "PDF repair is not available in this browser version yet", icon: Wrench, accept: "application/pdf" },
  { slug: "jpg-to-pdf", name: "JPG To PDF", description: "Convert JPG images to PDF documents", icon: FileImage, badge: "JPG", accept: "image/jpeg" },
  { slug: "png-to-pdf", name: "PNG To PDF", description: "Convert PNG images to PDF documents", icon: FileImage, badge: "PNG", accept: "image/png" },
  { slug: "bmp-to-pdf", name: "BMP To PDF", description: "BMP to PDF conversion is not available in this browser version yet", icon: ImageIcon, badge: "BMP", accept: "image/bmp" },
  { slug: "tiff-to-pdf", name: "TIFF To PDF", description: "TIFF to PDF conversion is not available in this browser version yet", icon: ImageIcon, badge: "TIFF", accept: "image/tiff" },
  { slug: "word-to-pdf", name: "Word to PDF", description: "Convert DOCX Word documents to PDF; legacy DOC files are not supported", icon: FileText, badge: "W", accept: ".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
  { slug: "powerpoint-to-pdf", name: "Powerpoint To PDF", description: "PowerPoint to PDF conversion is not available in this browser version yet", icon: FileType, badge: "P", accept: ".ppt,.pptx,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation" },
  { slug: "txt-to-pdf", name: "TXT To PDF", description: "Convert text files to PDF documents", icon: FileText, badge: "TXT", accept: ".txt" },
  { slug: "excel-to-pdf", name: "Excel To PDF", description: "Excel to PDF conversion is not available in this browser version yet", icon: FileSpreadsheet, badge: "X", accept: ".xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
  { slug: "protect-pdf", name: "Protect PDF", description: "Add a password and encrypt your PDF file", icon: LockKeyhole, accept: "application/pdf" },
  { slug: "unlock-pdf", name: "Unlock PDF", description: "Remove password encryption from a PDF when you know its password", icon: UnlockKeyhole, accept: "application/pdf" },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function getToolPath(slug: string): string {
  return `/${slug}`;
}
