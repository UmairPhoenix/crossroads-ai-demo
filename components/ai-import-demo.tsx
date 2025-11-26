"use client"

import { useState } from "react"
import { AIImportPanel } from "./ai-import-panel"
import { PropertyForm } from "./property-form"
import type { PropertyData } from "@/lib/types"

export function AIImportDemo() {
  const [propertyData, setPropertyData] = useState<PropertyData>({
    address: "",
    zipCode: "",
    lotSize: "",
    landValue: "",
    aboveGroundGLA: "",
    salePrice: "",
    saleDate: "",
    yearBuilt: "",
    condition: "",
    quality: "",
  })

  const handleApplyData = (data: Partial<PropertyData>) => {
    setPropertyData((prev) => ({
      ...prev,
      ...data,
    }))
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <AIImportPanel onApplyData={handleApplyData} />
      <PropertyForm data={propertyData} onChange={setPropertyData} />
    </div>
  )
}
