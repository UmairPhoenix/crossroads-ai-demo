export interface PropertyData {
  address: string
  zipCode: string
  lotSize: string
  landValue: string
  aboveGroundGLA: string
  salePrice: string
  saleDate: string
  yearBuilt: string
  condition: string
  quality: string
  // Optional fields from AI response
  gla?: string
}
