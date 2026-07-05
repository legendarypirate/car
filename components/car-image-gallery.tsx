'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { RotateCcw } from 'lucide-react'

interface CarImage {
  id: string
  url: string
  isPrimary: boolean
  order: number
}

interface CarImageGalleryProps {
  images: CarImage[]
  carTitle: string
}

export function CarImageGallery({ images, carTitle }: CarImageGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  
  if (!images || images.length === 0) {
    return null
  }

  const selectedImage = images[selectedImageIndex]
  const totalImages = images.length

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Main Image */}
      {selectedImage && (
        <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-200 mb-4 group">
          <Image
            src={selectedImage.url}
            alt={`${carTitle} - Image ${selectedImageIndex + 1}`}
            fill
            className="object-cover transition-opacity duration-300"
            priority={selectedImageIndex === 0}
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          <div className="absolute bottom-4 left-4">
            <Button className="bg-black/70 hover:bg-black/90 text-white">
              <RotateCcw className="h-4 w-4 mr-2" />
              360° ХАРАХ
            </Button>
          </div>
          <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded text-sm">
            {totalImages > 0 ? `${selectedImageIndex + 1}/${totalImages} Зураг` : 'Зураггүй'}
          </div>
        </div>
      )}

      {/* Thumbnail Slider */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.slice(0, 24).map((image, index) => (
            <button
              key={image.id}
              onClick={() => setSelectedImageIndex(index)}
              className={`relative flex-shrink-0 w-24 h-16 overflow-hidden rounded-lg bg-gray-200 cursor-pointer hover:opacity-80 transition-opacity border-2 ${
                selectedImageIndex === index
                  ? 'border-blue-500 opacity-100'
                  : 'border-transparent hover:border-blue-300'
              }`}
              aria-label={`Select image ${index + 1}`}
            >
              <Image
                src={image.url}
                alt={`${carTitle} - Thumbnail ${index + 1}`}
                fill
                className="object-cover"
                sizes="96px"
              />
            </button>
          ))}
          {images.length > 24 && (
            <div className="flex-shrink-0 w-24 h-16 rounded-lg bg-gray-200 flex items-center justify-center text-sm text-gray-600 font-medium border-2 border-dashed border-gray-300">
              +{images.length - 24}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

