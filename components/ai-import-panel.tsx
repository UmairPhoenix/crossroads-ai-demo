"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Upload, Sparkles, ArrowRight, FileText, Loader2, FileDown } from "lucide-react"
import type { PropertyData } from "@/lib/types"
import { extractTextFromFile } from "@/lib/extractor"

interface AIImportPanelProps {
  onApplyData: (data: Partial<PropertyData>) => void
}

const SAMPLE_PROPERTY_DATA = `PROPERTY APPRAISAL REPORT
Date: January 15, 2024
File #: APR-2024-0892

SUBJECT PROPERTY INFORMATION
============================

Property Address: 4521 Oakwood Drive, Austin, TX 78745

SITE DATA
---------
Lot Size: 8,450 sq ft (0.194 acres)
Zoning: R-1 Single Family Residential
Topography: Level, slightly sloped to rear
Utilities: All public utilities available

IMPROVEMENTS
------------
Building Type: Single Family Residence
Gross Living Area (GLA): 2,340 sq ft
Above Grade: 2,340 sq ft
Below Grade: None (slab foundation)

Year Built: 2006
Effective Age: 12 years
Remaining Economic Life: 50 years

ROOM COUNT
----------
Bedrooms: 4
Bathrooms: 2.5
Total Rooms: 9

CONSTRUCTION DETAILS
--------------------
Foundation: Concrete slab
Exterior: Brick veneer with stone accents
Roof: Composition shingle, age 8 years
Windows: Double-pane vinyl
HVAC: Central A/C and gas heat, 4 years old

INTERIOR FEATURES
-----------------
Flooring: Hardwood in living areas, carpet in bedrooms, tile in wet areas
Kitchen: Granite counters, stainless appliances, updated 2019
Bathrooms: Master updated 2020, others original

CONDITION ASSESSMENT
--------------------
Overall Condition: Good
Functional Utility: Average
Quality of Construction: Above Average

ADDITIONAL FEATURES
-------------------
- Covered patio (320 sq ft)
- Attached 2-car garage (440 sq ft)
- Fenced backyard
- Sprinkler system
- Storage shed

APPRAISER NOTES
---------------
Property is well-maintained with quality updates to kitchen and master bath. 
Minor deferred maintenance noted: exterior paint showing wear, some carpet 
replacement needed in secondary bedrooms. Overall, property presents well 
and is consistent with neighborhood standards.`

const MOCK_EXTRACTED_TEXT = `Sample Extracted Text:
Address: 123 Main Street
GLA: 1850 sq ft
Lot Size: 7200 sq ft
Year Built: 1998
Condition: Good`

export function AIImportPanel({ onApplyData }: AIImportPanelProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [extractedText, setExtractedText] = useState("")
  const [aiResult, setAiResult] = useState<string>("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [parsedData, setParsedData] = useState<Partial<PropertyData> | null>(null)

const handleFileUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  setUploadedFile(file);
  setIsAnalyzing(true);
  setExtractedText("Extracting...");

  try {
    const text = await extractTextFromFile(file);
    setExtractedText(text);
  } catch (err) {
    console.error(err);
    setExtractedText("Error extracting text.");
  } finally {
    setIsAnalyzing(false);
    setAiResult("");
    setParsedData(null);
  }
}, []);

  const handleLoadSampleData = () => {
    setUploadedFile(null)
    setExtractedText(SAMPLE_PROPERTY_DATA)
    setAiResult("")
    setParsedData(null)
  }

  const handleRunAnalysis = async () => {
    if (!extractedText) return

    setIsAnalyzing(true)
    setAiResult("")
    setParsedData(null)

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: extractedText }),
      })

      const data = await response.json()

      if (data.error) {
        setAiResult(JSON.stringify({ error: data.error }, null, 2))
      } else {
        setAiResult(JSON.stringify(data.result, null, 2))
        setParsedData(data.result)
      }
    } catch (error) {
      setAiResult(JSON.stringify({ error: "Failed to analyze text" }, null, 2))
    } finally {
      setIsAnalyzing(false)
    }
  }

const handleApplyToForm = () => {
  if (parsedData) {
    onApplyData({
      address: parsedData.address ?? "",
      zipCode: parsedData.zipCode ?? "",
      lotSize: String(parsedData.lotSize ?? ""),
      landValue: parsedData.landValue ?? "",
      aboveGroundGLA: String(parsedData.aboveGroundGLA ?? ""),
      salePrice: parsedData.salePrice ?? "",
      saleDate: parsedData.saleDate ?? "",
      yearBuilt: String(parsedData.yearBuilt ?? ""),
      condition: parsedData.condition ?? "",
      quality: parsedData.quality ?? "",
    })
  }
}

  return (
    <Card className="border-slate-200 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <CardTitle className="text-xl text-slate-900">AI Data Import</CardTitle>
          <Badge variant="secondary" className="bg-[#1b4db3]/10 text-[#1b4db3] hover:bg-[#1b4db3]/20">
            Beta
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* File Upload */}
        <div className="space-y-2">
          <Label className="text-slate-700">Upload Document</Label>
          <div className="relative">
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.txt"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex items-center justify-center gap-3 p-6 border-2 border-dashed border-slate-300 rounded-lg bg-slate-50 hover:bg-slate-100 hover:border-[#1b4db3]/50 transition-colors">
              <Upload className="w-5 h-5 text-slate-500" />
              <span className="text-slate-600">
                {uploadedFile ? (
                  <span className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    {uploadedFile.name}
                  </span>
                ) : (
                  "Drop PDF, image, or text file here"
                )}
              </span>
            </div>
          </div>
          <Button
            onClick={handleLoadSampleData}
            variant="ghost"
            size="sm"
            className="w-full text-slate-600 hover:text-[#1b4db3] hover:bg-[#1b4db3]/5"
          >
            <FileDown className="w-4 h-4 mr-2" />
            Load Sample Property Data (for testing)
          </Button>
        </div>

        {/* Extracted Text */}
        <div className="space-y-2">
          <Label className="text-slate-700">Extracted Raw Content</Label>
          <Textarea
            value={extractedText}
            onChange={(e) => setExtractedText(e.target.value)}
            placeholder="Upload a file or load sample data to see extracted content..."
            className="min-h-[140px] font-mono text-sm bg-white border-slate-200"
          />
        </div>

        {/* Run Analysis Button */}
        <Button
          onClick={handleRunAnalysis}
          disabled={!extractedText || isAnalyzing}
          className="w-full bg-[#1b4db3] hover:bg-[#153d91] text-white transition-all"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Run AI Analysis
            </>
          )}
        </Button>

        {/* AI Result */}
        {aiResult && (
          <div className="space-y-2">
            <Label className="text-slate-700">AI Structured Result</Label>
            <pre className="p-4 bg-slate-900 text-green-400 rounded-lg text-sm overflow-x-auto font-mono">
              {aiResult}
            </pre>
          </div>
        )}

        {/* Apply to Form Button */}
        {parsedData && (
          <Button
            onClick={handleApplyToForm}
            variant="outline"
            className="w-full border-[#1b4db3] text-[#1b4db3] hover:bg-[#1b4db3]/5 transition-all bg-transparent"
          >
            <ArrowRight className="w-4 h-4 mr-2" />
            Apply to Property Form
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
