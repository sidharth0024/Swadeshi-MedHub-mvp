"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calculator, Clock, AlertTriangle } from "lucide-react"
import { calculateDosage, type DosageInfo } from "@/lib/medicine-interactions"
import { products } from "@/lib/product-data"

export function DosageCalculator() {
  const [selectedProduct, setSelectedProduct] = useState("")
  const [age, setAge] = useState("")
  const [weight, setWeight] = useState("")
  const [condition, setCondition] = useState("")
  const [dosageInfo, setDosageInfo] = useState<DosageInfo | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const conditions = [
    "Stress & Anxiety",
    "Digestive Health",
    "Immunity Boost",
    "Joint Pain",
    "Sleep Issues",
    "General Wellness",
    "Respiratory Health",
    "Skin Problems",
    "Hair Loss",
    "Weight Management",
  ]

  const handleCalculate = () => {
    if (!selectedProduct || !age || !condition) return

    setIsCalculating(true)
    setTimeout(() => {
      const result = calculateDosage(selectedProduct, Number.parseInt(age), Number.parseFloat(weight), condition)
      setDosageInfo(result)
      setIsCalculating(false)
    }, 800)
  }

  const resetCalculator = () => {
    setSelectedProduct("")
    setAge("")
    setWeight("")
    setCondition("")
    setDosageInfo(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calculator className="h-5 w-5 text-blue-500" />
          <span>Dosage Calculator</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Get personalized dosage recommendations based on your age, weight, and health condition
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Input Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="product">Select Medicine</Label>
            <Select value={selectedProduct} onValueChange={setSelectedProduct}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a medicine" />
              </SelectTrigger>
              <SelectContent>
                {products.slice(0, 10).map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="condition">Health Condition</Label>
            <Select value={condition} onValueChange={setCondition}>
              <SelectTrigger>
                <SelectValue placeholder="Select condition" />
              </SelectTrigger>
              <SelectContent>
                {conditions.map((cond) => (
                  <SelectItem key={cond} value={cond}>
                    {cond}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Age (years)</Label>
            <Input
              id="age"
              type="number"
              placeholder="Enter your age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              min="1"
              max="120"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="weight">Weight (kg) - Optional</Label>
            <Input
              id="weight"
              type="number"
              placeholder="Enter your weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              min="1"
              max="300"
            />
          </div>
        </div>

        {/* Calculate Button */}
        <div className="flex space-x-2">
          <Button
            onClick={handleCalculate}
            disabled={!selectedProduct || !age || !condition || isCalculating}
            className="flex-1"
          >
            {isCalculating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Calculating...
              </>
            ) : (
              <>
                <Calculator className="h-4 w-4 mr-2" />
                Calculate Dosage
              </>
            )}
          </Button>
          <Button variant="outline" onClick={resetCalculator}>
            Reset
          </Button>
        </div>

        {/* Dosage Results */}
        {dosageInfo && (
          <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-green-500" />
              <h4 className="font-medium">Recommended Dosage</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Medicine</Label>
                <p className="text-sm text-muted-foreground">{dosageInfo.productName}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Age Group</Label>
                <p className="text-sm text-muted-foreground">{dosageInfo.ageGroup}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Dosage</Label>
                <p className="text-sm text-muted-foreground">{dosageInfo.dosage}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Frequency</Label>
                <p className="text-sm text-muted-foreground">{dosageInfo.frequency}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Duration</Label>
                <p className="text-sm text-muted-foreground">{dosageInfo.duration}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Condition</Label>
                <p className="text-sm text-muted-foreground">{dosageInfo.condition}</p>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium">Instructions</Label>
              <p className="text-sm text-muted-foreground mt-1">{dosageInfo.instructions}</p>
            </div>

            {dosageInfo.precautions.length > 0 && (
              <div>
                <Label className="text-sm font-medium">Precautions</Label>
                <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                  {dosageInfo.precautions.map((precaution, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-orange-500 mt-0.5">•</span>
                      <span>{precaution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* No Results */}
        {dosageInfo === null && selectedProduct && age && condition && !isCalculating && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              No specific dosage information found for this combination. Please consult with a healthcare professional
              for personalized advice.
            </AlertDescription>
          </Alert>
        )}

        {/* Disclaimer */}
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="text-xs">
            <strong>Medical Disclaimer:</strong> This calculator provides general dosage guidelines only. Individual
            needs may vary. Always consult with a qualified healthcare professional before starting any new medication
            or supplement regimen.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}
