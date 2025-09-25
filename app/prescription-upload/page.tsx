"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, Camera, CheckCircle, AlertCircle, Clock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface PrescriptionUpload {
  id: string
  fileName: string
  uploadDate: string
  status: "processing" | "verified" | "rejected"
  doctorName?: string
  medicines?: string[]
  notes?: string
}

export default function PrescriptionUploadPage() {
  const [uploads, setUploads] = useState<PrescriptionUpload[]>([
    {
      id: "1",
      fileName: "prescription_jan_2025.jpg",
      uploadDate: "2025-01-15",
      status: "verified",
      doctorName: "Dr. Sharma",
      medicines: ["Paracetamol 500mg", "Amoxicillin 250mg", "Vitamin D3"],
      notes: "Take after meals. Complete the course.",
    },
    {
      id: "2",
      fileName: "prescription_dec_2024.pdf",
      uploadDate: "2024-12-28",
      status: "processing",
      doctorName: "Dr. Patel",
    },
  ])
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [doctorName, setDoctorName] = useState("")
  const [notes, setNotes] = useState("")
  const { toast } = useToast()

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const handleUpload = () => {
    if (!selectedFile) {
      toast({
        title: "No file selected",
        description: "Please select a prescription file to upload.",
        variant: "destructive",
      })
      return
    }

    // Simulate upload
    const newUpload: PrescriptionUpload = {
      id: Date.now().toString(),
      fileName: selectedFile.name,
      uploadDate: new Date().toISOString().split("T")[0],
      status: "processing",
      doctorName: doctorName || undefined,
      notes: notes || undefined,
    }

    setUploads([newUpload, ...uploads])
    setSelectedFile(null)
    setDoctorName("")
    setNotes("")

    toast({
      title: "Prescription uploaded successfully",
      description: "Your prescription is being processed. You'll be notified once it's verified.",
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "rejected":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-yellow-100 text-yellow-800"
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-balance">Prescription Upload</h1>
        <p className="text-muted-foreground mt-2">Upload your prescriptions for easy medicine ordering and tracking</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Upload New Prescription
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* File Upload */}
            <div className="space-y-2">
              <Label htmlFor="prescription-file">Prescription File</Label>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                <input
                  id="prescription-file"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <label htmlFor="prescription-file" className="cursor-pointer">
                  <div className="space-y-2">
                    <div className="flex justify-center">
                      {selectedFile ? (
                        <FileText className="h-12 w-12 text-primary" />
                      ) : (
                        <Camera className="h-12 w-12 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      {selectedFile ? (
                        <p className="text-sm font-medium">{selectedFile.name}</p>
                      ) : (
                        <>
                          <p className="text-sm font-medium">Click to upload or drag and drop</p>
                          <p className="text-xs text-muted-foreground">Supports JPG, PNG, PDF (Max 10MB)</p>
                        </>
                      )}
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Doctor Name */}
            <div className="space-y-2">
              <Label htmlFor="doctor-name">Doctor Name (Optional)</Label>
              <Input
                id="doctor-name"
                placeholder="Dr. Smith"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
              />
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Any special instructions or notes..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>

            <Button onClick={handleUpload} className="w-full bg-primary hover:bg-primary-dark" disabled={!selectedFile}>
              <Upload className="h-4 w-4 mr-2" />
              Upload Prescription
            </Button>
          </CardContent>
        </Card>

        {/* Upload History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Upload History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {uploads.map((upload) => (
                <div key={upload.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-sm">{upload.fileName}</h4>
                    <Badge className={getStatusColor(upload.status)}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(upload.status)}
                        {upload.status}
                      </span>
                    </Badge>
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Uploaded on {new Date(upload.uploadDate).toLocaleDateString()}
                  </div>

                  {upload.doctorName && (
                    <div className="text-sm">
                      <span className="font-medium">Doctor:</span> {upload.doctorName}
                    </div>
                  )}

                  {upload.medicines && (
                    <div className="space-y-2">
                      <span className="text-sm font-medium">Prescribed Medicines:</span>
                      <div className="flex flex-wrap gap-1">
                        {upload.medicines.map((medicine, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {medicine}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {upload.notes && (
                    <div className="text-sm">
                      <span className="font-medium">Notes:</span> {upload.notes}
                    </div>
                  )}

                  {upload.status === "verified" && (
                    <Button size="sm" className="w-full">
                      Order These Medicines
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
