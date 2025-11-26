"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Info } from "lucide-react"
import type { PropertyData } from "@/lib/types"

interface PropertyFormProps {
  data: PropertyData
  onChange: (data: PropertyData) => void
}

export function PropertyForm({ data, onChange }: PropertyFormProps) {
  const handleChange = (field: keyof PropertyData, value: string) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <Card className="border-slate-200 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl text-slate-900">Property Entry Form</CardTitle>
        <div className="flex items-start gap-2 mt-2 p-3 bg-blue-50 rounded-lg">
          <Info className="w-4 h-4 text-[#1b4db3] mt-0.5 shrink-0" />
          <p className="text-sm text-slate-600">This is a demo — data is shown as populated by the AI Import panel.</p>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="address" className="text-slate-700">
              Address
            </Label>
            <Input
              id="address"
              value={data.address}
              onChange={(e) => handleChange("address", e.target.value)}
              placeholder="Enter address"
              className="bg-white border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="zipCode" className="text-slate-700">
              Zip Code
            </Label>
            <Input
              id="zipCode"
              value={data.zipCode}
              onChange={(e) => handleChange("zipCode", e.target.value)}
              placeholder="Enter zip code"
              className="bg-white border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lotSize" className="text-slate-700">
              Lot Size
            </Label>
            <Input
              id="lotSize"
              value={data.lotSize}
              onChange={(e) => handleChange("lotSize", e.target.value)}
              placeholder="e.g., 7200 sq ft"
              className="bg-white border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="landValue" className="text-slate-700">
              Land Value
            </Label>
            <Input
              id="landValue"
              value={data.landValue}
              onChange={(e) => handleChange("landValue", e.target.value)}
              placeholder="Enter land value"
              className="bg-white border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="aboveGroundGLA" className="text-slate-700">
              Above Ground GLA
            </Label>
            <Input
              id="aboveGroundGLA"
              value={data.aboveGroundGLA}
              onChange={(e) => handleChange("aboveGroundGLA", e.target.value)}
              placeholder="e.g., 1850 sq ft"
              className="bg-white border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="salePrice" className="text-slate-700">
              Sale Price
            </Label>
            <Input
              id="salePrice"
              value={data.salePrice}
              onChange={(e) => handleChange("salePrice", e.target.value)}
              placeholder="Enter sale price"
              className="bg-white border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="saleDate" className="text-slate-700">
              Sale Date
            </Label>
            <Input
              id="saleDate"
              type="date"
              value={data.saleDate}
              onChange={(e) => handleChange("saleDate", e.target.value)}
              className="bg-white border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="yearBuilt" className="text-slate-700">
              Year Built
            </Label>
            <Input
              id="yearBuilt"
              value={data.yearBuilt}
              onChange={(e) => handleChange("yearBuilt", e.target.value)}
              placeholder="e.g., 1998"
              className="bg-white border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="condition" className="text-slate-700">
              Condition
            </Label>
            <Select value={data.condition} onValueChange={(value) => handleChange("condition", value)}>
              <SelectTrigger className="bg-white border-slate-200">
                <SelectValue placeholder="Select condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Excellent">Excellent</SelectItem>
                <SelectItem value="Good">Good</SelectItem>
                <SelectItem value="Average">Average</SelectItem>
                <SelectItem value="Fair">Fair</SelectItem>
                <SelectItem value="Poor">Poor</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quality" className="text-slate-700">
              Quality
            </Label>
            <Select value={data.quality} onValueChange={(value) => handleChange("quality", value)}>
              <SelectTrigger className="bg-white border-slate-200">
                <SelectValue placeholder="Select quality" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Luxury">Luxury</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Above Average">Above Average</SelectItem>
                <SelectItem value="Average">Average</SelectItem>
                <SelectItem value="Below Average">Below Average</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
