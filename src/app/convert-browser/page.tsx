import BrowserConverter from "@/components/app/BrowserConverter";

export const metadata = {
  title: "Browser-Based PDF Converter | Bank Statement to Excel",
  description: "Convert bank statement PDFs to Excel 100% in your browser with WebGPU-accelerated OCR",
};

export default function BrowserConvertPage() {
  return <BrowserConverter />;
}
