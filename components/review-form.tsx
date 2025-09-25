"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Star, Camera, X } from "lucide-react"

interface ReviewFormProps {
  productId: number
  productName: string
  productImage?: string
  onSubmit?: (review: any) => void
  onCancel?: () => void
}

export function ReviewForm({ productId, productName, productImage, onSubmit, onCancel }: ReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [title, setTitle] = useState("")
  const [review, setReview] = useState("")
  const [images, setImages] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setImages((prev) => [...prev, ...files].slice(0, 3)) // Max 3 images
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0 || !title.trim() || !review.trim()) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const reviewData = {
      productId,
      rating,
      title: title.trim(),
      review: review.trim(),
      images,
      date: new Date().toISOString(),
      verified: true,
    }

    onSubmit?.(reviewData)
    setIsSubmitting(false)
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Write a Review</CardTitle>
        <div className="flex items-center space-x-4">
          {productImage && (
            <img
              src={productImage || "/placeholder.svg"}
              alt={productName}
              className="w-16 h-16 object-cover rounded-lg"
            />
          )}
          <div>
            <h3 className="font-medium">{productName}</h3>
            <p className="text-sm text-muted-foreground">Share your experience with this product</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Rating */}
          <div>
            <Label className="text-base font-medium">Overall Rating *</Label>
            <div className="flex items-center space-x-2 mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className="focus:outline-none"
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  onClick={() => setRating(star)}
                >
                  <Star
                    className={`h-8 w-8 transition-colors ${
                      star <= (hoveredRating || rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm text-muted-foreground">
                {rating > 0 && (
                  <>
                    {rating} star{rating !== 1 ? "s" : ""} -{rating === 1 && " Poor"}
                    {rating === 2 && " Fair"}
                    {rating === 3 && " Good"}
                    {rating === 4 && " Very Good"}
                    {rating === 5 && " Excellent"}
                  </>
                )}
              </span>
            </div>
          </div>

          {/* Review Title */}
          <div>
            <Label htmlFor="title" className="text-base font-medium">
              Review Title *
            </Label>
            <Input
              id="title"
              placeholder="Summarize your experience in a few words"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">{title.length}/100 characters</p>
          </div>

          {/* Review Text */}
          <div>
            <Label htmlFor="review" className="text-base font-medium">
              Your Review *
            </Label>
            <Textarea
              id="review"
              placeholder="Tell others about your experience with this product. What did you like or dislike? How did it help you?"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              rows={5}
              maxLength={1000}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">{review.length}/1000 characters</p>
          </div>

          {/* Image Upload */}
          <div>
            <Label className="text-base font-medium">Add Photos (Optional)</Label>
            <p className="text-sm text-muted-foreground mb-2">
              Help others by showing the product. You can upload up to 3 images.
            </p>

            {images.length < 3 && (
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                <Camera className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <label htmlFor="images" className="cursor-pointer">
                  <span className="text-sm font-medium text-primary hover:text-primary/80">Click to upload images</span>
                  <input
                    id="images"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB each</p>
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
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Guidelines */}
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-medium mb-2">Review Guidelines</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Be honest and helpful to other customers</li>
              <li>• Focus on the product's effectiveness and quality</li>
              <li>• Mention any side effects or concerns you experienced</li>
              <li>• Keep your review respectful and constructive</li>
            </ul>
          </div>

          {/* Submit Buttons */}
          <div className="flex space-x-4">
            <Button
              type="submit"
              disabled={rating === 0 || !title.trim() || !review.trim() || isSubmitting}
              className="flex-1 bg-primary hover:bg-primary-dark"
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
              className="bg-transparent"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
