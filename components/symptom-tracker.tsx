"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Calendar, TrendingUp, Plus, X } from "lucide-react"

interface SymptomEntry {
  id: string
  date: string
  symptoms: string[]
  severity: number
  notes: string
  triggers?: string[]
  medications?: string[]
}

export function SymptomTracker() {
  const [entries, setEntries] = useState<SymptomEntry[]>([
    {
      id: "1",
      date: "2024-01-15",
      symptoms: ["Headache", "Fatigue"],
      severity: 6,
      notes: "Stress from work, didn't sleep well",
      triggers: ["Stress", "Poor sleep"],
      medications: ["Ashwagandha"],
    },
    {
      id: "2",
      date: "2024-01-14",
      symptoms: ["Joint pain", "Stiffness"],
      severity: 4,
      notes: "Morning stiffness, better after exercise",
      triggers: ["Weather change"],
      medications: ["Turmeric capsules"],
    },
  ])

  const [newEntry, setNewEntry] = useState({
    symptoms: [] as string[],
    severity: 5,
    notes: "",
    triggers: [] as string[],
    medications: [] as string[],
  })

  const [currentSymptom, setCurrentSymptom] = useState("")
  const [currentTrigger, setCurrentTrigger] = useState("")
  const [currentMedication, setCurrentMedication] = useState("")

  const commonSymptoms = [
    "Headache",
    "Fatigue",
    "Joint pain",
    "Muscle ache",
    "Nausea",
    "Dizziness",
    "Insomnia",
    "Anxiety",
    "Digestive issues",
    "Skin irritation",
  ]

  const commonTriggers = ["Stress", "Weather change", "Poor sleep", "Diet", "Exercise", "Hormones", "Allergies"]

  const addSymptom = () => {
    if (currentSymptom && !newEntry.symptoms.includes(currentSymptom)) {
      setNewEntry({ ...newEntry, symptoms: [...newEntry.symptoms, currentSymptom] })
      setCurrentSymptom("")
    }
  }

  const removeSymptom = (symptom: string) => {
    setNewEntry({ ...newEntry, symptoms: newEntry.symptoms.filter((s) => s !== symptom) })
  }

  const addTrigger = () => {
    if (currentTrigger && !newEntry.triggers.includes(currentTrigger)) {
      setNewEntry({ ...newEntry, triggers: [...newEntry.triggers, currentTrigger] })
      setCurrentTrigger("")
    }
  }

  const removeTrigger = (trigger: string) => {
    setNewEntry({ ...newEntry, triggers: newEntry.triggers.filter((t) => t !== trigger) })
  }

  const addMedication = () => {
    if (currentMedication && !newEntry.medications.includes(currentMedication)) {
      setNewEntry({ ...newEntry, medications: [...newEntry.medications, currentMedication] })
      setCurrentMedication("")
    }
  }

  const removeMedication = (medication: string) => {
    setNewEntry({ ...newEntry, medications: newEntry.medications.filter((m) => m !== medication) })
  }

  const saveEntry = () => {
    if (newEntry.symptoms.length === 0) return

    const entry: SymptomEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      ...newEntry,
    }

    setEntries([entry, ...entries])
    setNewEntry({
      symptoms: [],
      severity: 5,
      notes: "",
      triggers: [],
      medications: [],
    })
  }

  const getSeverityColor = (severity: number) => {
    if (severity <= 3) return "bg-green-500"
    if (severity <= 6) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getSeverityLabel = (severity: number) => {
    if (severity <= 3) return "Mild"
    if (severity <= 6) return "Moderate"
    return "Severe"
  }

  return (
    <div className="space-y-6">
      {/* Add New Entry */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-blue-500" />
            <span>Log New Symptoms</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Symptoms */}
          <div>
            <Label>Symptoms</Label>
            <div className="flex space-x-2 mt-2">
              <Select value={currentSymptom} onValueChange={setCurrentSymptom}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Select or type symptom" />
                </SelectTrigger>
                <SelectContent>
                  {commonSymptoms.map((symptom) => (
                    <SelectItem key={symptom} value={symptom}>
                      {symptom}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                placeholder="Or type custom symptom"
                value={currentSymptom}
                onChange={(e) => setCurrentSymptom(e.target.value)}
                className="flex-1"
              />
              <Button onClick={addSymptom} size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {newEntry.symptoms.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {newEntry.symptoms.map((symptom) => (
                  <Badge key={symptom} variant="secondary">
                    {symptom}
                    <button onClick={() => removeSymptom(symptom)} className="ml-2">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Severity */}
          <div>
            <Label>Severity (1-10)</Label>
            <div className="mt-2 space-y-2">
              <div className="flex items-center space-x-4">
                <span className="text-sm w-12">Mild</span>
                <Progress value={newEntry.severity * 10} className="flex-1" />
                <span className="text-sm w-12">Severe</span>
                <span className="text-sm font-medium w-8">{newEntry.severity}</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={newEntry.severity}
                onChange={(e) => setNewEntry({ ...newEntry, severity: Number.parseInt(e.target.value) })}
                className="w-full"
              />
            </div>
          </div>

          {/* Triggers */}
          <div>
            <Label>Possible Triggers</Label>
            <div className="flex space-x-2 mt-2">
              <Select value={currentTrigger} onValueChange={setCurrentTrigger}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Select trigger" />
                </SelectTrigger>
                <SelectContent>
                  {commonTriggers.map((trigger) => (
                    <SelectItem key={trigger} value={trigger}>
                      {trigger}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={addTrigger} size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {newEntry.triggers.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {newEntry.triggers.map((trigger) => (
                  <Badge key={trigger} variant="outline">
                    {trigger}
                    <button onClick={() => removeTrigger(trigger)} className="ml-2">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Medications */}
          <div>
            <Label>Medications Taken</Label>
            <div className="flex space-x-2 mt-2">
              <Input
                placeholder="Enter medication name"
                value={currentMedication}
                onChange={(e) => setCurrentMedication(e.target.value)}
                className="flex-1"
              />
              <Button onClick={addMedication} size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {newEntry.medications.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {newEntry.medications.map((medication) => (
                  <Badge key={medication} variant="secondary" className="bg-green-100 text-green-800">
                    {medication}
                    <button onClick={() => removeMedication(medication)} className="ml-2">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Notes */}
          <div>
            <Label>Additional Notes</Label>
            <Textarea
              placeholder="Any additional details about your symptoms..."
              value={newEntry.notes}
              onChange={(e) => setNewEntry({ ...newEntry, notes: e.target.value })}
              className="mt-2"
            />
          </div>

          <Button onClick={saveEntry} disabled={newEntry.symptoms.length === 0} className="w-full">
            Save Entry
          </Button>
        </CardContent>
      </Card>

      {/* Symptom History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-green-500" />
            <span>Symptom History</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {entries.map((entry) => (
              <div key={entry.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm text-muted-foreground">{entry.date}</div>
                  <div className="flex items-center space-x-2">
                    <div className={`h-2 w-16 rounded-full ${getSeverityColor(entry.severity)}`}></div>
                    <span className="text-sm font-medium">{getSeverityLabel(entry.severity)}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <Label className="text-sm font-medium">Symptoms</Label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {entry.symptoms.map((symptom) => (
                        <Badge key={symptom} variant="secondary">
                          {symptom}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {entry.triggers && entry.triggers.length > 0 && (
                    <div>
                      <Label className="text-sm font-medium">Triggers</Label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {entry.triggers.map((trigger) => (
                          <Badge key={trigger} variant="outline">
                            {trigger}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {entry.medications && entry.medications.length > 0 && (
                    <div>
                      <Label className="text-sm font-medium">Medications</Label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {entry.medications.map((medication) => (
                          <Badge key={medication} className="bg-green-100 text-green-800">
                            {medication}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {entry.notes && (
                    <div>
                      <Label className="text-sm font-medium">Notes</Label>
                      <p className="text-sm text-muted-foreground mt-1">{entry.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
