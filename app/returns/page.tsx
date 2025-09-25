"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Package, AlertCircle, CheckCircle, Upload } from "lucide-react"
import Link from "next/link"

export default function ReturnsPage() {
  const [step, setStep] = useState(1)
  const [selectedOrder, setSelectedOrder] = useState("")
  const [returnType, setReturnType] = useState("")
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [returnReason, setReturnReason] = useState("")
  const [description, setDescription] = useState("")
  const [images, setImages] = useState<File[]>([])

  // Mock order data
  const eligibleOrders = [
    {
      id: "SMH001",
      date: "2024-01-17",
      status: "delivered",
      items: [
        { id: "1", name: "Ashwagandha Capsules", quantity: 2, price: 299, returnable: true },
        { id: "2", name: "Triphala Powder", quantity: 1, price: 199, returnable: true },
        { id: "3", name: "Brahmi Tablets", quantity: 1, price: 249, returnable: false, reason: "Opened package" },
      ],
    },
    {
      id: "SMH004",
      date: "2023-12-23",
      status: "delivered",
      items: [
        { id: "4", name: "Arjuna Capsules", quantity: 1, price: 249, returnable: true },
        { id: "5", name: "Moringa Powder", quantity: 1, price: 199, returnable: true },
      ],
    },
  ]

  const returnReasons = [
    "Product damaged during shipping",
    "Wrong product received",
    "Product expired or near expiry",
    "Product not as described",
    "Quality issues",
    "Allergic reaction",
    "Doctor advised to discontinue",
    "Other",
  ]

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setImages((prev) => [...prev, ...files].slice(0, 5))
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleItemSelection = (itemId: string, checked: boolean) => {
    if (checked) {
      setSelectedItems((prev) => [...prev, itemId])
    } else {
      setSelectedItems((prev) => prev.filter((id) => id !== itemId))
    }
  }

  const selectedOrderData = eligibleOrders.find((order) => order.id === selectedOrder)
  const selectedItemsData = selectedOrderData?.items.filter((item) => selectedItems.includes(item.id)) || []
  const refundAmount = selectedItemsData.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleSubmit = () => {
    // In real app, submit return request to API
    console.log({
      orderId: selectedOrder,
      returnType,
      items: selectedItems,
      reason: returnReason,
      description,
      images,
    })
    setStep(5) // Success step
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/account/orders">
            <Button variant="ghost" size="sm" className="bg-transparent">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Orders
            </Button>
          </Link>
          <h1 className="text-3xl font-bold mt-4">Return & Refund</h1>
          <p className="text-muted-foreground">Request a return or exchange for your order</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((stepNum) => (
                <div key={stepNum} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step >= stepNum ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {stepNum}
                  </div>
                  {stepNum < 4 && <div className={`w-12 h-0.5 ${step > stepNum ? "bg-primary" : "bg-muted"}`} />}
                </div>
              ))}
            </div>
          </div>

          {/* Step 1: Select Order */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Select Order</CardTitle>
                <p className="text-muted-foreground">Choose the order you want to return items from</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {eligibleOrders.length === 0 ? (
                  <div className="text-center py-8">
                    <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No eligible orders</h3>
                    <p className="text-muted-foreground">You don't have any orders eligible for returns.</p>
                  </div>
                ) : (
                  <RadioGroup value={selectedOrder} onValueChange={setSelectedOrder}>
                    {eligibleOrders.map((order) => (
                      <div key={order.id} className="flex items-center space-x-3 p-4 border rounded-lg">
                        <RadioGroupItem value={order.id} id={order.id} />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium">Order #{order.id}</h4>
                              <p className="text-sm text-muted-foreground">
                                Delivered on {new Date(order.date).toLocaleDateString()}
                              </p>
                            </div>
                            <Badge variant="secondary">{order.items.length} items</Badge>
                          </div>
                          <div className="mt-2 space-y-1">
                            {order.items.map((item) => (
                              <div key={item.id} className="text-sm text-muted-foreground">
                                {item.name} × {item.quantity}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                )}
                <div className="flex justify-end">
                  <Button
                    onClick={() => setStep(2)}
                    disabled={!selectedOrder}
                    className="bg-primary hover:bg-primary-dark"
                  >
                    Continue
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Select Items */}
          {step === 2 && selectedOrderData && (
            <Card>
              <CardHeader>
                <CardTitle>Select Items to Return</CardTitle>
                <p className="text-muted-foreground">
                  Choose which items you want to return from order #{selectedOrder}
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {selectedOrderData.items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3 p-4 border rounded-lg">
                      <Checkbox
                        id={item.id}
                        checked={selectedItems.includes(item.id)}
                        onCheckedChange={(checked) => handleItemSelection(item.id, checked as boolean)}
                        disabled={!item.returnable}
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{item.name}</h4>
                            <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                            {!item.returnable && (
                              <p className="text-sm text-red-600 flex items-center mt-1">
                                <AlertCircle className="h-3 w-3 mr-1" />
                                Not returnable: {item.reason}
                              </p>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">₹{item.price}</div>
                            {item.returnable && (
                              <Badge variant="outline" className="text-xs">
                                Returnable
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {selectedItems.length > 0 && (
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Estimated Refund Amount:</span>
                      <span className="text-lg font-bold text-primary">₹{refundAmount}</span>
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep(1)} className="bg-transparent">
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    disabled={selectedItems.length === 0}
                    className="bg-primary hover:bg-primary-dark"
                  >
                    Continue
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Return Details */}
          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Return Details</CardTitle>
                <p className="text-muted-foreground">Provide details about your return request</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-base font-medium">Return Type</Label>
                  <RadioGroup value={returnType} onValueChange={setReturnType} className="mt-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="refund" id="refund" />
                      <Label htmlFor="refund">Refund - Get your money back</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="exchange" id="exchange" />
                      <Label htmlFor="exchange">Exchange - Replace with same product</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label className="text-base font-medium">Reason for Return</Label>
                  <RadioGroup value={returnReason} onValueChange={setReturnReason} className="mt-2">
                    {returnReasons.map((reason) => (
                      <div key={reason} className="flex items-center space-x-2">
                        <RadioGroupItem value={reason} id={reason} />
                        <Label htmlFor={reason} className="text-sm">
                          {reason}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div>
                  <Label htmlFor="description" className="text-base font-medium">
                    Additional Details
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Please provide more details about the issue..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-base font-medium">Upload Images (Optional)</Label>
                  <p className="text-sm text-muted-foreground mb-2">
                    Upload photos to help us understand the issue better
                  </p>

                  {images.length < 5 && (
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                      <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <label htmlFor="images" className="cursor-pointer">
                        <span className="text-sm font-medium text-primary hover:text-primary/80">
                          Click to upload images
                        </span>
                        <input
                          id="images"
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                      <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB each (max 5 images)</p>
                    </div>
                  )}

                  {images.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {images.map((image, index) => (
                        <div key={index} className="relative">
                          <img
                            src={URL.createObjectURL(image) || "/placeholder.svg"}
                            alt={`Upload ${index + 1}`}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep(2)} className="bg-transparent">
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(4)}
                    disabled={!returnType || !returnReason}
                    className="bg-primary hover:bg-primary-dark"
                  >
                    Review Request
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Review & Submit */}
          {step === 4 && (
            <Card>
              <CardHeader>
                <CardTitle>Review Your Return Request</CardTitle>
                <p className="text-muted-foreground">Please review the details before submitting</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Order Information</h4>
                    <div className="text-sm space-y-1">
                      <p>
                        <span className="font-medium">Order ID:</span> #{selectedOrder}
                      </p>
                      <p>
                        <span className="font-medium">Return Type:</span> {returnType}
                      </p>
                      <p>
                        <span className="font-medium">Reason:</span> {returnReason}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Items to Return</h4>
                    <div className="space-y-2">
                      {selectedItemsData.map((item) => (
                        <div key={item.id} className="text-sm flex justify-between">
                          <span>
                            {item.name} × {item.quantity}
                          </span>
                          <span>₹{item.price}</span>
                        </div>
                      ))}
                      <div className="border-t pt-2 font-medium flex justify-between">
                        <span>Total Refund:</span>
                        <span>₹{refundAmount}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {description && (
                  <div>
                    <h4 className="font-medium mb-2">Additional Details</h4>
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">{description}</p>
                  </div>
                )}

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">What happens next?</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• We'll review your return request within 24 hours</li>
                    <li>• If approved, we'll send you a return shipping label</li>
                    <li>• Pack the items securely and ship them back to us</li>
                    <li>• Refund will be processed within 5-7 business days after we receive the items</li>
                  </ul>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep(3)} className="bg-transparent">
                    Back
                  </Button>
                  <Button onClick={handleSubmit} className="bg-primary hover:bg-primary-dark">
                    Submit Return Request
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 5: Success */}
          {step === 5 && (
            <Card>
              <CardContent className="text-center py-12">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-green-600 mb-2">Return Request Submitted!</h2>
                <p className="text-muted-foreground mb-6">
                  Your return request has been submitted successfully. We'll review it and get back to you within 24
                  hours.
                </p>
                <div className="bg-muted/50 p-4 rounded-lg mb-6">
                  <p className="text-sm">
                    <span className="font-medium">Return Request ID:</span> RTN{Date.now().toString().slice(-6)}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Estimated Refund:</span> ₹{refundAmount}
                  </p>
                </div>
                <div className="flex justify-center space-x-4">
                  <Link href="/account/orders">
                    <Button variant="outline" className="bg-transparent">
                      View Orders
                    </Button>
                  </Link>
                  <Link href="/products">
                    <Button className="bg-primary hover:bg-primary-dark">Continue Shopping</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
