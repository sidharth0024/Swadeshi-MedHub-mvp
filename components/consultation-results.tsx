"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Brain,
  Pill,
  Heart,
  Utensils,
  AlertTriangle,
  Download,
  Share2,
  ShoppingCart,
  CheckCircle,
  Info,
} from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { useCartStore } from "@/lib/cart-store"
import { getProductById } from "@/lib/product-data"
import type { ConsultationResponse } from "@/lib/consultation-data"
import Link from "next/link"

interface ConsultationResultsProps {
  responses: ConsultationResponse[]
  recommendations: {
    conditions: any[]
    products: number[]
    lifestyle: string[]
    dietary: string[]
    precautions: string[]
  }
  doshaScores: {
    vata: number
    pitta: number
    kapha: number
  }
}

export function ConsultationResults({ responses, recommendations, doshaScores }: ConsultationResultsProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const { addItem } = useCartStore()

  const recommendedProducts = recommendations.products.map((id) => getProductById(id)).filter(Boolean)

  const addAllToCart = () => {
    recommendedProducts.forEach((product) => {
      if (product) {
        addItem(product)
      }
    })
  }

  const getDominantDosha = () => {
    const { vata, pitta, kapha } = doshaScores
    if (vata >= pitta && vata >= kapha) return "Vata"
    if (pitta >= kapha) return "Pitta"
    return "Kapha"
  }

  const getDoshaDescription = (dosha: string) => {
    switch (dosha) {
      case "Vata":
        return "You have a Vata-dominant constitution, characterized by movement, creativity, and quick thinking. Focus on grounding, warming foods and regular routines."
      case "Pitta":
        return "You have a Pitta-dominant constitution, characterized by fire, intensity, and strong digestion. Focus on cooling, calming practices and avoid excessive heat."
      case "Kapha":
        return "You have a Kapha-dominant constitution, characterized by stability, strength, and steady energy. Focus on stimulating activities and lighter foods."
      default:
        return "Your constitution shows a balanced combination of doshas."
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Results Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Your Personalized Health Report</h1>
          <p className="text-muted-foreground">
            Based on your responses, we've created a comprehensive health plan tailored just for you
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Button onClick={addAllToCart} className="bg-primary hover:bg-primary-dark">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add All to Cart
          </Button>
          <Button variant="outline" className="bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
          <Button variant="outline" className="bg-transparent">
            <Share2 className="h-4 w-4 mr-2" />
            Share Results
          </Button>
        </div>

        {/* Results Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="constitution">Constitution</TabsTrigger>
            <TabsTrigger value="medicines">Medicines</TabsTrigger>
            <TabsTrigger value="lifestyle">Lifestyle</TabsTrigger>
            <TabsTrigger value="precautions">Safety</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Health Conditions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Heart className="h-5 w-5 mr-2 text-red-500" />
                    Identified Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {recommendations.conditions.length === 0 ? (
                    <p className="text-muted-foreground">
                      No specific conditions identified. Focus on general wellness.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {recommendations.conditions.map((condition) => (
                        <div key={condition.id} className="p-3 border rounded-lg">
                          <h4 className="font-medium">{condition.name}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{condition.description}</p>
                          <Badge variant="outline" className="mt-2">
                            {condition.category}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Dosha Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Brain className="h-5 w-5 mr-2 text-purple-500" />
                    Your Constitution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Vata</span>
                        <span className="text-sm">{doshaScores.vata}%</span>
                      </div>
                      <Progress value={doshaScores.vata} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Pitta</span>
                        <span className="text-sm">{doshaScores.pitta}%</span>
                      </div>
                      <Progress value={doshaScores.pitta} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Kapha</span>
                        <span className="text-sm">{doshaScores.kapha}%</span>
                      </div>
                      <Progress value={doshaScores.kapha} className="h-2" />
                    </div>
                    <div className="pt-2 border-t">
                      <Badge variant="secondary" className="mb-2">
                        Dominant: {getDominantDosha()}
                      </Badge>
                      <p className="text-sm text-muted-foreground">{getDoshaDescription(getDominantDosha())}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Recommendations Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Pill className="h-4 w-4 mr-2 text-blue-500" />
                        Medicines
                      </span>
                      <Badge>{recommendations.products.length}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Heart className="h-4 w-4 mr-2 text-green-500" />
                        Lifestyle Tips
                      </span>
                      <Badge>{recommendations.lifestyle.length}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Utensils className="h-4 w-4 mr-2 text-orange-500" />
                        Dietary Advice
                      </span>
                      <Badge>{recommendations.dietary.length}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center">
                        <AlertTriangle className="h-4 w-4 mr-2 text-red-500" />
                        Precautions
                      </span>
                      <Badge>{recommendations.precautions.length}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Constitution Tab */}
          <TabsContent value="constitution" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="h-6 w-6 mr-3 text-purple-600" />
                  Your Ayurvedic Constitution (Prakriti)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Vata */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 relative">
                      <Progress value={doshaScores.vata} className="h-24 w-24 rounded-full" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold">{doshaScores.vata}%</span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Vata</h3>
                    <p className="text-sm text-muted-foreground">
                      Air & Space elements. Governs movement, breathing, and nervous system.
                    </p>
                  </div>

                  {/* Pitta */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 relative">
                      <Progress value={doshaScores.pitta} className="h-24 w-24 rounded-full" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold">{doshaScores.pitta}%</span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Pitta</h3>
                    <p className="text-sm text-muted-foreground">
                      Fire & Water elements. Governs digestion, metabolism, and transformation.
                    </p>
                  </div>

                  {/* Kapha */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 relative">
                      <Progress value={doshaScores.kapha} className="h-24 w-24 rounded-full" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold">{doshaScores.kapha}%</span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Kapha</h3>
                    <p className="text-sm text-muted-foreground">
                      Earth & Water elements. Governs structure, immunity, and stability.
                    </p>
                  </div>
                </div>

                <div className="bg-muted/50 p-6 rounded-lg">
                  <h4 className="font-semibold mb-3">Your Dominant Dosha: {getDominantDosha()}</h4>
                  <p className="text-muted-foreground">{getDoshaDescription(getDominantDosha())}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Medicines Tab */}
          <TabsContent value="medicines" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Pill className="h-6 w-6 mr-3 text-blue-600" />
                  Recommended Medicines
                </CardTitle>
              </CardHeader>
              <CardContent>
                {recommendedProducts.length === 0 ? (
                  <p className="text-muted-foreground">No specific medicines recommended at this time.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recommendedProducts.map((product) => (
                      <ProductCard key={product!.id} product={product!} />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Lifestyle Tab */}
          <TabsContent value="lifestyle" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Lifestyle Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Heart className="h-6 w-6 mr-3 text-green-600" />
                    Lifestyle Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {recommendations.lifestyle.length === 0 ? (
                    <p className="text-muted-foreground">No specific lifestyle changes recommended.</p>
                  ) : (
                    <ul className="space-y-3">
                      {recommendations.lifestyle.map((tip, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>

              {/* Dietary Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Utensils className="h-6 w-6 mr-3 text-orange-600" />
                    Dietary Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {recommendations.dietary.length === 0 ? (
                    <p className="text-muted-foreground">No specific dietary changes recommended.</p>
                  ) : (
                    <ul className="space-y-3">
                      {recommendations.dietary.map((tip, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Precautions Tab */}
          <TabsContent value="precautions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-6 w-6 mr-3 text-red-600" />
                  Important Safety Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <Info className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-red-900 mb-2">Disclaimer</h4>
                      <p className="text-red-800 text-sm">
                        This consultation is for informational purposes only and should not replace professional medical
                        advice. Always consult with a qualified healthcare provider before starting any new treatment.
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3">
                  {recommendations.precautions.map((precaution, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                      <span>{precaution}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Next Steps */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ShoppingCart className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-semibold mb-2">Order Medicines</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Add recommended medicines to your cart and place an order
                </p>
                <Button onClick={addAllToCart} size="sm" className="bg-primary hover:bg-primary-dark">
                  Add to Cart
                </Button>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-semibold mb-2">Track Progress</h4>
                <p className="text-sm text-muted-foreground mb-3">Monitor your health improvements and symptoms</p>
                <Link href="/account">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    View Profile
                  </Button>
                </Link>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Brain className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="font-semibold mb-2">Follow-up</h4>
                <p className="text-sm text-muted-foreground mb-3">Schedule a follow-up consultation in 4-6 weeks</p>
                <Button variant="outline" size="sm" className="bg-transparent">
                  Schedule Follow-up
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  )
}
