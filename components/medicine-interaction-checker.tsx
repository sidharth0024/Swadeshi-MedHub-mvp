"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { X, Plus, AlertTriangle, CheckCircle, AlertCircle } from "lucide-react"
import { checkMedicineInteractions, type MedicineInteraction } from "@/lib/medicine-interactions"

export function MedicineInteractionChecker() {
  const [medicines, setMedicines] = useState<string[]>([])
  const [currentMedicine, setCurrentMedicine] = useState("")
  const [interactions, setInteractions] = useState<MedicineInteraction[]>([])
  const [isChecking, setIsChecking] = useState(false)

  const addMedicine = () => {
    if (currentMedicine.trim() && !medicines.includes(currentMedicine.trim())) {
      const newMedicines = [...medicines, currentMedicine.trim()]
      setMedicines(newMedicines)
      setCurrentMedicine("")

      // Check interactions
      setIsChecking(true)
      setTimeout(() => {
        const foundInteractions = checkMedicineInteractions(newMedicines)
        setInteractions(foundInteractions)
        setIsChecking(false)
      }, 500)
    }
  }

  const removeMedicine = (index: number) => {
    const newMedicines = medicines.filter((_, i) => i !== index)
    setMedicines(newMedicines)

    // Recheck interactions
    const foundInteractions = checkMedicineInteractions(newMedicines)
    setInteractions(foundInteractions)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "severe":
        return "bg-red-100 text-red-800 border-red-200"
      case "moderate":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "mild":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "severe":
        return <AlertTriangle className="h-4 w-4" />
      case "moderate":
        return <AlertCircle className="h-4 w-4" />
      case "mild":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <CheckCircle className="h-4 w-4" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5 text-orange-500" />
          <span>Medicine Interaction Checker</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Check for potential interactions between your medicines and supplements
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add Medicine */}
        <div className="flex space-x-2">
          <Input
            placeholder="Enter medicine or supplement name..."
            value={currentMedicine}
            onChange={(e) => setCurrentMedicine(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addMedicine()}
          />
          <Button onClick={addMedicine} disabled={!currentMedicine.trim()}>
            <Plus className="h-4 w-4 mr-2" />
            Add
          </Button>
        </div>

        {/* Current Medicines */}
        {medicines.length > 0 && (
          <div>
            <h4 className="font-medium mb-3">Current Medicines ({medicines.length})</h4>
            <div className="flex flex-wrap gap-2">
              {medicines.map((medicine, index) => (
                <Badge key={index} variant="secondary" className="px-3 py-1">
                  {medicine}
                  <button onClick={() => removeMedicine(index)} className="ml-2 hover:text-red-600">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Checking Status */}
        {isChecking && (
          <div className="flex items-center space-x-2 text-muted-foreground">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
            <span>Checking for interactions...</span>
          </div>
        )}

        {/* Interaction Results */}
        {medicines.length > 1 && !isChecking && (
          <div>
            <h4 className="font-medium mb-3">Interaction Results</h4>
            {interactions.length === 0 ? (
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>No known interactions found between your current medicines.</AlertDescription>
              </Alert>
            ) : (
              <div className="space-y-3">
                {interactions.map((interaction, index) => (
                  <Alert key={index} className={getSeverityColor(interaction.severity)}>
                    <div className="flex items-start space-x-3">
                      {getSeverityIcon(interaction.severity)}
                      <div className="flex-1">
                        <div className="font-medium mb-1">
                          {interaction.medicine1} + {interaction.medicine2}
                        </div>
                        <p className="text-sm mb-2">{interaction.description}</p>
                        <div className="text-sm font-medium">Recommendation:</div>
                        <p className="text-sm">{interaction.recommendation}</p>
                        <Badge className={`mt-2 ${getSeverityColor(interaction.severity)}`}>
                          {interaction.severity.toUpperCase()} INTERACTION
                        </Badge>
                      </div>
                    </div>
                  </Alert>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Disclaimer */}
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="text-xs">
            <strong>Disclaimer:</strong> This tool provides general information only. Always consult with a healthcare
            professional before starting, stopping, or changing any medication regimen.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}
