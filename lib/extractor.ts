// /lib/extractors.ts
//
// Lightweight browser-only PDF text extraction using unpdf
// + Tesseract for images (OCR)
//

import { extractText } from 'unpdf';
import Tesseract from 'tesseract.js';

// PDF extraction for digital PDFs
export async function extractTextFromPDF(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    
    // Extract text using unpdf (pure browser, no workers needed)
    const { text, totalPages } = await extractText(arrayBuffer, {
      mergePages: true, // Combine all pages into one string
    });
    
    console.log(`Extracted text from ${totalPages} pages`);
    
    // If no text was extracted, it's likely a scanned PDF
    if (!text || text.trim().length === 0) {
      console.warn("Empty PDF text — falling back to OCR.");
      return extractTextFromImage(file);
    }
    
    return text.trim();
    
  } catch (err) {
    console.error("PDF extraction failed:", err);
    throw new Error(`PDF extraction failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
  }
}

// Image OCR (works for scanned PDFs and photos)
export async function extractTextFromImage(file: File): Promise<string> {
  try {
    const result = await Tesseract.recognize(file, "eng", {
      logger: (m) => console.log("OCR:", m),
    });
    
    return result.data.text;
  } catch (err) {
    console.error("Image OCR error:", err);
    throw new Error(`Image OCR failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
  }
}

// Unified extractor
export async function extractTextFromFile(file: File): Promise<string> {
  const type = file.type;
  
  if (type.includes("pdf") || file.name.toLowerCase().endsWith('.pdf')) {
    return extractTextFromPDF(file);
  }
  
  if (type.includes("image") || /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(file.name)) {
    return extractTextFromImage(file);
  }
  
  if (type.includes("text") || file.name.endsWith(".txt")) {
    return file.text();
  }
  
  throw new Error(`Unsupported file type: ${type || file.name}`);
}