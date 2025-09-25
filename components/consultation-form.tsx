"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, ArrowRight, Brain } from "lucide-react"
import {
  consultationQuestions,
  analyzeConsultation,
  calculateDoshaScores,
  type ConsultationResponse,
} from "@/lib/consultation-data"
import { ConsultationResults } from "@/components/consultation-results"

export function ConsultationForm() {
  const [currentStep, setCurrentStep] = useState(0)
  const [responses, setResponses] = useState<ConsultationResponse[]>([])
  const [showResults, setShowResults] = useState(false)

  const currentQuestion = consultationQuestions[currentStep]
  const progress = ((currentStep + 1) / consultationQuestions.length) * 100

  const handleResponse = (answer: string | string[] | number) => {
    const newResponse: ConsultationResponse = {
      questionId: currentQuestion.id,
      answer,
    }

    setResponses((prev) => {
      const filtered = prev.filter((r) => r.questionId !== currentQuestion.id)
      return [...filtered, newResponse]
    })
  }

  const handleNext = () => {
    if (currentStep < consultationQuestions.length - 1) {
      setCurrentStep((prev) => prev + 1)
    } else {
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const getCurrentResponse = () => {
    return responses.find((r) => r.questionId === currentQuestion.id)?.answer
  }

  const isAnswered = () => {
    const response = getCurrentResponse()
    return response !== undefined && response !== null && response !== ""
  }

  if (showResults) {
    const recommendations = analyzeConsultation(responses)
    const doshaScores = calculateDoshaScores(responses)

    return <ConsultationResults responses={responses} recommendations={recommendations} doshaScores={doshaScores} />
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Brain className="h-6 w-6 text-primary" />
                <span className="font-semibold">Health Consultation</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {currentStep + 1} of {consultationQuestions.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-balance">{currentQuestion.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Single Choice */}
              {currentQuestion.type === "single" && (
                <RadioGroup value={(getCurrentResponse() as string) || ""} onValueChange={handleResponse}>
                  <div className="space-y-3">
                    {currentQuestion.options?.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <RadioGroupItem value={option} id={option} />
                        <Label htmlFor={option} className="cursor-pointer flex-1">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              )}

              {/* Multiple Choice */}
              {currentQuestion.type === "multiple" && (
                <div className="space-y-3">
                  {currentQuestion.options?.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={option}
                        checked={((getCurrentResponse() as string[]) || []).includes(option)}
                        onCheckedChange={(checked) => {
                          const currentAnswers = (getCurrentResponse() as string[]) || []
                          if (checked) {
                            handleResponse([...currentAnswers, option])
                          } else {
                            handleResponse(currentAnswers.filter((a) => a !== option))
                          }
                        }}
                      />
                      <Label htmlFor={option} className="cursor-pointer flex-1">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              )}

              {/* Scale */}
              {currentQuestion.type === "scale" && (
                <div className="space-y-4">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>1 (Low)</span>
                    <span>5 (High)</span>
                  </div>
                  <RadioGroup
                    value={getCurrentResponse()?.toString() || ""}
                    onValueChange={(value) => handleResponse(Number.parseInt(value))}
                  >
                    <div className="flex justify-between">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <div key={num} className="flex flex-col items-center space-y-2">
                          <RadioGroupItem value={num.toString()} id={num.toString()} />
                          <Label htmlFor={num.toString()} className="cursor-pointer">
                            {num}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>
              )}

              {/* Text Input */}
              {currentQuestion.type === "text" && (
                <Textarea
                  value={(getCurrentResponse() as string) || ""}
                  onChange={(e) => handleResponse(e.target.value)}
                  placeholder="Please provide details..."
                  rows={4}
                />
              )}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 0} className="bg-transparent">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            <Button onClick={handleNext} disabled={!isAnswered()} className="bg-primary hover:bg-primary-dark">
              {currentStep === consultationQuestions.length - 1 ? "Get Results" : "Next"}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>

          {/* Help Text */}
          <div className="text-center mt-6 text-sm text-muted-foreground">
            All information is kept confidential and used only for generating your personalized recommendations.
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
