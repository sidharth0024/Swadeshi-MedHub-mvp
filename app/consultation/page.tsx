"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Brain, Heart, Leaf, ArrowRight, Clock, Users, Shield } from "lucide-react"
import { ConsultationForm } from "@/components/consultation-form"

export default function ConsultationPage() {
  const [showForm, setShowForm] = useState(false)

  if (showForm) {
    return <ConsultationForm />
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="mb-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-balance">AI-Powered Health Consultation</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Get personalized Ayurvedic medicine recommendations based on your unique health profile and symptoms
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge variant="secondary" className="px-4 py-2">
              <Clock className="h-4 w-4 mr-2" />
              5-10 minutes
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Users className="h-4 w-4 mr-2" />
              10,000+ consultations
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Shield className="h-4 w-4 mr-2" />
              Completely confidential
            </Badge>
          </div>

          <Button
            size="lg"
            className="bg-primary hover:bg-primary-dark text-lg px-8 py-3"
            onClick={() => setShowForm(true)}
          >
            Start Free Consultation
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </div>

        {/* How It Works */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">How Our AI Consultation Works</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Answer Questions</h3>
                <p className="text-muted-foreground">
                  Complete a comprehensive health assessment covering your symptoms, lifestyle, and Ayurvedic
                  constitution
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-green-600">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">AI Analysis</h3>
                <p className="text-muted-foreground">
                  Our AI analyzes your responses using traditional Ayurvedic principles and modern health science
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-600">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Get Recommendations</h3>
                <p className="text-muted-foreground">
                  Receive personalized medicine recommendations, lifestyle tips, and dietary suggestions
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* What You'll Get */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">What You'll Receive</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Leaf className="h-6 w-6 mr-3 text-green-600" />
                  Personalized Medicine Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Specific Ayurvedic medicines for your conditions</li>
                  <li>• Dosage instructions and usage guidelines</li>
                  <li>• Product availability at nearby stores</li>
                  <li>• Alternative options based on your preferences</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="h-6 w-6 mr-3 text-red-600" />
                  Holistic Health Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Lifestyle modifications for better health</li>
                  <li>• Dietary recommendations based on your constitution</li>
                  <li>• Yoga and exercise suggestions</li>
                  <li>• Stress management techniques</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="h-6 w-6 mr-3 text-blue-600" />
                  Dosha Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Your unique Ayurvedic constitution (Prakriti)</li>
                  <li>• Current imbalance assessment (Vikriti)</li>
                  <li>• Seasonal and lifestyle recommendations</li>
                  <li>• Long-term wellness strategies</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-6 w-6 mr-3 text-purple-600" />
                  Safety & Precautions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Medicine interaction warnings</li>
                  <li>• Contraindications and side effects</li>
                  <li>• When to consult a healthcare provider</li>
                  <li>• Follow-up recommendations</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Users Say</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="flex text-yellow-400 mb-2">{"★".repeat(5)}</div>
                  <p className="text-muted-foreground">
                    "The consultation was incredibly detailed and the recommendations were spot-on for my digestive
                    issues. I've been feeling much better!"
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                    <span className="font-semibold text-primary">P</span>
                  </div>
                  <div>
                    <div className="font-medium">Priya S.</div>
                    <div className="text-sm text-muted-foreground">Mumbai</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="flex text-yellow-400 mb-2">{"★".repeat(5)}</div>
                  <p className="text-muted-foreground">
                    "Amazing how accurate the dosha analysis was! The lifestyle recommendations have made a real
                    difference in my energy levels."
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                    <span className="font-semibold text-primary">R</span>
                  </div>
                  <div>
                    <div className="font-medium">Rajesh K.</div>
                    <div className="text-sm text-muted-foreground">Delhi</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="flex text-yellow-400 mb-2">{"★".repeat(5)}</div>
                  <p className="text-muted-foreground">
                    "The consultation helped me understand my body better. The medicine recommendations were perfect for
                    my stress issues."
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                    <span className="font-semibold text-primary">A</span>
                  </div>
                  <div>
                    <div className="font-medium">Anita M.</div>
                    <div className="text-sm text-muted-foreground">Bangalore</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-primary/5 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Health Journey?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of users who have discovered their path to better health through personalized Ayurvedic
            consultation
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary-dark text-lg px-8 py-3"
            onClick={() => setShowForm(true)}
          >
            Begin Free Consultation
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            No registration required • Completely free • Results in minutes
          </p>
        </section>
      </main>

      <Footer />
    </div>
  )
}
