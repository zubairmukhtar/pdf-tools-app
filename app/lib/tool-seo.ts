export type ToolSeoContent = {
  description: string;
  intro: string;
  steps: string[];
  tips: string[];
  faqs: { question: string; answer: string }[];
};

export const toolSeoContent: Record<string, ToolSeoContent> = {
  "merge-pdf": {
    description: "Combine PDF files in one document and arrange their pages before downloading.",
    intro: "Use the PDF workspace to bring documents together, check the page order, and download one combined PDF.",
    steps: [
      "Choose a PDF file to open the workspace.",
      "Use Add PDF files to include the other documents you want to combine.",
      "Drag pages into the right order, then select Save & Download.",
    ],
    tips: [
      "Add files in any order, then arrange the page thumbnails before saving.",
      "Preview pages and remove any that should not be part of the final document.",
    ],
    faqs: [
      { question: "Can I combine more than two PDF files?", answer: "Yes. Add additional PDFs from the workspace before saving the combined document." },
      { question: "Can I change the order of pages?", answer: "Yes. Drag a page thumbnail to reposition it before downloading." },
    ],
  },
  "rotate-pdf": {
    description: "Rotate individual PDF pages or turn every page before downloading an updated file.",
    intro: "Correct sideways or upside-down pages in the browser. Review the page previews so the saved PDF has the orientation you expect.",
    steps: [
      "Choose a PDF file to load its page previews.",
      "Use the rotate controls on a page, or choose Rotate Left or Rotate Right to turn all pages.",
      "Check the previews and select Save & Download.",
    ],
    tips: [
      "Rotate one page at a time when a document mixes portrait and landscape pages.",
      "Use the page preview to confirm orientation before saving.",
    ],
    faqs: [
      { question: "Can I rotate just one page?", answer: "Yes. Use the rotate buttons on that page's thumbnail." },
      { question: "Does rotating change the original PDF?", answer: "No. The tool downloads an edited copy and leaves your original file unchanged." },
    ],
  },
  "remove-pages": {
    description: "Remove unwanted pages from a PDF and download a copy with the remaining pages.",
    intro: "Select and delete pages you do not need, then review the remaining pages before saving a new PDF.",
    steps: [
      "Choose a PDF file to open its page thumbnails.",
      "Delete unwanted pages using the page controls or select pages and choose Delete Selected.",
      "Review the remaining pages and select Save & Download.",
    ],
    tips: [
      "Use the page previews to identify the right pages before removing them.",
      "Deleted pages can be restored before you save the PDF.",
    ],
    faqs: [
      { question: "Can I delete every page?", answer: "No. At least one page must remain in the PDF." },
      { question: "Can I undo a page deletion before saving?", answer: "Yes. Choose Restore Pages to bring deleted pages back before downloading." },
    ],
  },
  "organize-pdf": {
    description: "Reorder, rotate, remove, or combine PDF pages in the browser workspace.",
    intro: "Arrange PDF pages visually before downloading. You can also add another PDF, rotate pages, or remove pages you no longer need.",
    steps: [
      "Choose a PDF file to load its pages into the workspace.",
      "Drag thumbnails to reorder pages, and use the page controls to rotate or remove them.",
      "Add another PDF if needed, review the result, and select Save & Download.",
    ],
    tips: [
      "Use the page previews to check the sequence before exporting.",
      "Restore deleted pages if you change your mind before saving.",
    ],
    faqs: [
      { question: "Can I organize pages from multiple PDFs together?", answer: "Yes. Add more PDFs in the workspace, then arrange their pages together." },
      { question: "Can I preview a page while organizing?", answer: "Yes. Use the zoom control on a page thumbnail to inspect it." },
    ],
  },
  "compress-pdf": {
    description: "Compress PDF streams in your browser and compare the original and recompressed file sizes.",
    intro: "Upload a PDF to recompress its streams in your browser. The tool preserves selectable text and vector content, then shows the original size, output size, and percentage saved before you download.",
    steps: [
      "Choose a PDF file to start browser-based compression.",
      "Compare the original and recompressed file sizes.",
      "Download the recompressed PDF if the result suits your needs.",
    ],
    tips: [
      "Compression preserves text and vector content; it does not downsample embedded images.",
      "Image-heavy or already optimized PDFs may see little or no size reduction.",
    ],
    faqs: [
      { question: "Will compression make every PDF smaller?", answer: "Not always. PDFs with already compressed streams or large embedded images may show little reduction, and some outputs can be larger. Compare both sizes before downloading." },
      { question: "Will my text remain selectable?", answer: "Yes. This compressor recompresses PDF streams without converting pages into images, so text stays selectable and vector graphics remain vectors." },
    ],
  },
  "protect-pdf": {
    description: "Add a password and encrypt your PDF file with AES-256 in your browser.",
    intro: "Set and confirm an opening password to encrypt a PDF with AES-256. The tool creates a protected copy and leaves your original file unchanged.",
    steps: [
      "Choose the PDF file you want to protect.",
      "Enter a password of at least 8 characters and confirm it.",
      "Select Encrypt PDF, then download the protected copy.",
    ],
    tips: [
      "Use a long, unique passphrase and store it somewhere safe.",
      "The password cannot be recovered if you forget it.",
    ],
    faqs: [
      { question: "Does this change my original PDF?", answer: "No. The tool creates a separate encrypted copy and leaves the original file unchanged." },
      { question: "Can a forgotten password be recovered?", answer: "No. Keep the password safe; this tool cannot recover it if it is lost." },
    ],
  },
  "unlock-pdf": {
    description: "Remove password encryption from a PDF in your browser when you provide its password.",
    intro: "Enter the password for a PDF you are authorized to access. The tool removes encryption and creates a separate unlocked copy.",
    steps: [
      "Choose the password-protected PDF file.",
      "Enter its password and select Unlock PDF.",
      "Download the unlocked copy.",
    ],
    tips: [
      "You must know the PDF password to unlock the file.",
      "The original encrypted PDF remains unchanged.",
    ],
    faqs: [
      { question: "Can I unlock a PDF without its password?", answer: "No. You must provide the correct password to remove PDF encryption." },
      { question: "Does unlocking change my original file?", answer: "No. The tool creates a separate unlocked copy and leaves the original unchanged." },
    ],
  },
  "grayscale-pdf": {
    description: "Grayscale conversion is not available in this browser version; use the workspace for PDF page edits.",
    intro: "This page currently does not convert PDF colors to grayscale. The PDF workspace can still help you organize, rotate, remove, combine, or extract pages.",
    steps: [
      "Choose a PDF file to open the page workspace.",
      "Use the available page controls to organize or edit its pages.",
      "Select Save & Download to export the updated PDF.",
    ],
    tips: [
      "For a grayscale copy, change the color settings in the document's original app before exporting to PDF.",
      "Keep the original file if you may need its color version later.",
    ],
    faqs: [
      { question: "Can I convert a color PDF to grayscale here?", answer: "Not yet. Grayscale conversion is not implemented in the current browser version." },
      { question: "Can I still rotate or reorder PDF pages?", answer: "Yes. The workspace supports page rotation, reordering, removal, combining, and extraction." },
    ],
  },
  "extract-pdf-pages": {
    description: "Select PDF pages to create a separate document containing only those pages.",
    intro: "Choose the pages you need from a PDF and save them as a separate document, while leaving the source file unchanged.",
    steps: [
      "Choose a PDF file to load its page thumbnails.",
      "Select the pages you want in the extracted PDF.",
      "Select Save & Download to create a file containing the selected pages.",
    ],
    tips: [
      "Check the selected page count before saving so the export contains the pages you intend.",
      "You can reorder selected pages before downloading the extracted document.",
    ],
    faqs: [
      { question: "Can I extract several pages at once?", answer: "Yes. Select each page you want included, then save the PDF." },
      { question: "Does extraction remove pages from my original file?", answer: "No. It downloads a separate PDF and does not change your original." },
    ],
  },
  "repair-pdf": {
    description: "PDF repair is not available in this browser version; the workspace supports common page edits.",
    intro: "This page currently cannot repair damaged or unreadable PDFs. For PDFs that open successfully, the workspace supports page organization and editing.",
    steps: [
      "If the PDF opens, choose it to view its page thumbnails.",
      "Use the available controls to rotate, reorder, remove, combine, or extract pages.",
      "Select Save & Download to export the edited PDF.",
    ],
    tips: [
      "Try opening the original file in the app that created it and exporting a fresh PDF.",
      "Keep a backup copy of a damaged file before attempting recovery elsewhere.",
    ],
    faqs: [
      { question: "Can this tool recover a damaged PDF?", answer: "No. PDF repair is not implemented in the current browser version." },
      { question: "What if the PDF does not open?", answer: "The workspace cannot edit a file it cannot read. Try exporting a fresh PDF from its original application." },
    ],
  },
  "jpg-to-pdf": {
    description: "Convert a JPG image into a PDF file in your browser.",
    intro: "Turn a JPG image into a downloadable PDF. The image is placed on a standard PDF page while preserving its proportions.",
    steps: [
      "Choose a JPG image from your device.",
      "Select Convert to PDF.",
      "Save the downloaded PDF to your device.",
    ],
    tips: [
      "Use a clear, high-resolution image for sharper text and details in the PDF.",
      "Crop or rotate the image before converting if you need a particular layout.",
    ],
    faqs: [
      { question: "Can I convert multiple JPG images at once?", answer: "This converter currently accepts one image per conversion." },
      { question: "Will the image be stretched to fill the page?", answer: "No. The image is scaled to fit the page while keeping its proportions." },
    ],
  },
  "png-to-pdf": {
    description: "Convert a PNG image into a PDF file in your browser.",
    intro: "Create a PDF from a PNG image without stretching it. The converted file downloads directly to your device.",
    steps: [
      "Choose a PNG image from your device.",
      "Select Convert to PDF.",
      "Save the downloaded PDF to your device.",
    ],
    tips: [
      "PNG works well for screenshots, diagrams, and images with sharp edges.",
      "Check the image dimensions first if you need a specific print size.",
    ],
    faqs: [
      { question: "Can I convert multiple PNG images at once?", answer: "This converter currently accepts one image per conversion." },
      { question: "Will the PNG's proportions be preserved?", answer: "Yes. The image is scaled to fit the PDF page without changing its proportions." },
    ],
  },
  "bmp-to-pdf": {
    description: "BMP to PDF conversion is not available in this browser version; JPG and PNG conversion are supported.",
    intro: "BMP conversion is not implemented in the current browser version. To create a PDF here, first save the image as JPG or PNG and use the matching converter.",
    steps: [
      "Open the BMP image in an image editor on your device.",
      "Save or export a copy as JPG or PNG.",
      "Use the JPG to PDF or PNG to PDF converter to create a PDF.",
    ],
    tips: [
      "Keep the original BMP if you need an uncompressed source copy.",
      "Choose PNG for crisp graphics or JPG for photographic images.",
    ],
    faqs: [
      { question: "Can I convert a BMP file directly here?", answer: "Not currently. This browser version supports JPG and PNG image-to-PDF conversion." },
      { question: "What should I do instead?", answer: "Convert the BMP to JPG or PNG on your device, then use the corresponding converter." },
    ],
  },
  "tiff-to-pdf": {
    description: "TIFF to PDF conversion is not available in this browser version; JPG and PNG conversion are supported.",
    intro: "TIFF conversion is not implemented in the current browser version. Save a copy as JPG or PNG on your device to use the available image-to-PDF converters.",
    steps: [
      "Open the TIFF image in an image editor on your device.",
      "Export a copy in JPG or PNG format.",
      "Use the JPG to PDF or PNG to PDF converter to create a PDF.",
    ],
    tips: [
      "Keep the original TIFF if you need its original quality or metadata.",
      "Choose the exported image format based on whether it is a photo or a graphic.",
    ],
    faqs: [
      { question: "Can I convert a TIFF file directly here?", answer: "Not currently. This browser version supports JPG and PNG image-to-PDF conversion." },
      { question: "Can I convert a TIFF to JPG first?", answer: "Yes. Export it as JPG or PNG on your device, then use the matching converter." },
    ],
  },
  "word-to-pdf": {
    description: "Convert DOCX Word documents to PDF in your browser; legacy DOC files are not supported.",
    intro: "Convert a DOCX document to a simple PDF in your browser. This converter extracts document text, so complex Word formatting may not be retained.",
    steps: [
      "Choose a DOCX file from your device.",
      "Select Convert to PDF.",
      "Open the downloaded PDF and check its text and page breaks.",
    ],
    tips: [
      "Review tables, images, and special formatting after conversion; this tool extracts text rather than reproducing the full Word layout.",
      "Save legacy DOC documents as DOCX in a word processor before converting.",
    ],
    faqs: [
      { question: "Does this converter support DOC files?", answer: "No. The current browser converter supports DOCX files, not legacy DOC files." },
      { question: "Will the PDF look exactly like the Word document?", answer: "Not necessarily. The converter extracts text and creates a simple PDF, so complex formatting, tables, and images may not be preserved." },
    ],
  },
  "powerpoint-to-pdf": {
    description: "PowerPoint to PDF conversion is not available in this browser version.",
    intro: "PowerPoint conversion is not implemented in the current browser version. Export the presentation to PDF from PowerPoint or another compatible presentation app.",
    steps: [
      "Open the presentation in PowerPoint or a compatible presentation app.",
      "Choose its Export or Save As PDF option.",
      "Review the resulting PDF to check slide layout and fonts.",
    ],
    tips: [
      "Embed or replace fonts that may not be available on another device.",
      "Check slide size and speaker notes settings before exporting.",
    ],
    faqs: [
      { question: "Can I convert PPT or PPTX files on this page?", answer: "Not currently. PowerPoint conversion is not implemented in this browser version." },
      { question: "How can I make a PDF from a presentation?", answer: "Use the Export or Save As PDF feature in PowerPoint or another compatible presentation app." },
    ],
  },
  "txt-to-pdf": {
    description: "Convert a plain text file into a simple PDF document in your browser.",
    intro: "Create a simple PDF from a TXT file. Text wraps to fit the page and continues onto additional pages when needed.",
    steps: [
      "Choose a plain text file from your device.",
      "Select Convert to PDF.",
      "Open the downloaded PDF and check line breaks and page breaks.",
    ],
    tips: [
      "Add blank lines and headings to the text file before converting if you want clearer sections.",
      "Check long lines and special characters in the exported PDF.",
    ],
    faqs: [
      { question: "Can a long text file span multiple PDF pages?", answer: "Yes. The converter wraps text to page width and adds pages as needed." },
      { question: "Will the original text file be changed?", answer: "No. The tool downloads a new PDF and leaves your TXT file unchanged." },
    ],
  },
  "excel-to-pdf": {
    description: "Convert XLS and XLSX spreadsheet data into a PDF in your browser.",
    intro: "Convert visible worksheet data into landscape PDF tables in your browser. The converter keeps cell values and worksheet names; it does not reproduce spreadsheet styling, charts, or formulas without cached results.",
    steps: [
      "Choose an XLS or XLSX workbook from your device.",
      "The converter creates a separate landscape PDF with a table for each visible worksheet.",
      "Review the downloaded PDF to check the table layout and values.",
    ],
    tips: [
      "Only visible worksheets are included in the exported PDF.",
      "Spreadsheet formatting, charts, and formulas without cached results are not reproduced.",
    ],
    faqs: [
      { question: "Which Excel formats can I convert?", answer: "The tool accepts XLS and XLSX workbooks." },
      { question: "Will the PDF preserve my spreadsheet formatting and charts?", answer: "No. It exports visible cell values as tables; it does not reproduce styling, charts, or formulas that do not have cached results." },
    ],
  },
};

export function getToolSeoContent(slug: string): ToolSeoContent | undefined {
  return toolSeoContent[slug];
}
