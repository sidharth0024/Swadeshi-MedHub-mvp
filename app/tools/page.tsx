"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MedicineInteractionChecker } from "@/components/medicine-interaction-checker"
import { DosageCalculator } from "@/components/dosage-calculator"
import { SymptomTracker } from "@/components/symptom-tracker"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Calculator, Calendar, Stethoscope } from "lucide-react"

export default function HealthToolsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Health Tools</h1>
          <p className="text-muted-foreground">Advanced tools to help you manage your health and medications safely</p>
        </div>

        <Tabs defaultValue="interactions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="interactions" className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4" />
              <span>Interactions</span>
            </TabsTrigger>
            <TabsTrigger value="dosage" className="flex items-center space-x-2">
              <Calculator className="h-4 w-4" />
              <span>Dosage</span>
            </TabsTrigger>
            <TabsTrigger value="symptoms" className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>Symptoms</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="interactions">
            <MedicineInteractionChecker />
          </TabsContent>

          <TabsContent value="dosage">
            <DosageCalculator />
          </TabsContent>

          <TabsContent value="symptoms">
            <SymptomTracker />
          </TabsContent>
        </Tabs>

        {/* Additional Tools Preview */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">More Health Tools Coming Soon</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="opacity-75">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Stethoscope className="h-5 w-5 text-purple-500" />
                  <span>Prescription Scanner</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Upload and scan your prescriptions to automatically add medicines to your cart and check for
                  interactions.
                </p>
              </CardContent>
            </Card>

            <Card className="opacity-75">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-green-500" />
                  <span>Medication Reminders</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Set up personalized medication reminders and track your adherence to treatment plans.
                </p>
              </CardContent>
            </Card>

            <Card className="opacity-75">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  <span>Health Insights</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Get AI-powered insights about your health patterns and personalized recommendations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
