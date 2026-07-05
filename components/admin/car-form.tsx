'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ImageUpload } from '@/components/admin/image-upload'
import { Car, CarImage } from '@prisma/client'

const carSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  titleMn: z.string().optional(),
  description: z.string().optional(),
  descriptionMn: z.string().optional(),
  make: z.string().optional(), // Keep for backward compatibility
  model: z.string().optional(), // Keep for backward compatibility
  brandId: z.string().optional(),
  modelId: z.string().optional(),
  year: z.coerce.number().min(1900).max(new Date().getFullYear() + 1),
  mileage: z.coerce.number().min(0),
  price: z.coerce.number().min(0),
  currency: z.string().default('MNT'),
  fuelType: z.enum(['PETROL', 'DIESEL', 'ELECTRIC', 'HYBRID', 'LPG']),
  transmission: z.enum(['MANUAL', 'AUTOMATIC', 'CVT']),
  bodyType: z.enum(['SEDAN', 'SUV', 'HATCHBACK', 'COUPE', 'WAGON', 'PICKUP', 'VAN', 'MINIVAN']),
  color: z.string().optional(),
  engineSize: z.string().optional(),
  location: z.string().optional(),
  phone: z.string().optional(),
  status: z.enum(['ACTIVE', 'SOLD', 'PENDING', 'DRAFT']),
  featured: z.boolean().default(false),
})

type CarFormData = z.infer<typeof carSchema>

interface CarFormProps {
  car?: Car & { images: CarImage[] }
}

export function CarForm({ car }: CarFormProps) {
  const router = useRouter()
  const [images, setImages] = useState<{ url: string; publicId?: string }[]>(
    car?.images.map((img) => ({ url: img.url, publicId: img.cloudinaryId || undefined })) || []
  )
  const [loading, setLoading] = useState(false)
  const [brands, setBrands] = useState<{ id: string; name: string }[]>([])
  const [models, setModels] = useState<{ id: string; name: string; brandId: string }[]>([])

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CarFormData>({
    resolver: zodResolver(carSchema),
    defaultValues: car
      ? {
          title: car.title,
          titleMn: car.titleMn || '',
          description: car.description || '',
          descriptionMn: car.descriptionMn || '',
          make: car.make,
          model: car.model,
          brandId: (car as any).brandId || '',
          modelId: (car as any).modelId || '',
          year: car.year,
          mileage: car.mileage,
          price: car.price,
          currency: car.currency,
          fuelType: car.fuelType,
          transmission: car.transmission,
          bodyType: car.bodyType,
          color: car.color || '',
          engineSize: car.engineSize || '',
          location: car.location || '',
          phone: (car as any).phone || '',
          status: car.status,
          featured: car.featured,
        }
      : {
          currency: 'MNT',
          status: 'ACTIVE',
          featured: false,
        },
  })

  const selectedBrandId = watch('brandId')

  useEffect(() => {
    fetch('/api/admin/brands')
      .then((res) => res.json())
      .then((data) => setBrands(data))
  }, [])

  useEffect(() => {
    if (selectedBrandId) {
      fetch(`/api/admin/models?brandId=${selectedBrandId}`)
        .then((res) => res.json())
        .then((data) => setModels(data))
    } else {
      setModels([])
      setValue('modelId', '')
    }
  }, [selectedBrandId, setValue])

  const onSubmit = async (data: CarFormData) => {
    setLoading(true)
    try {
      const response = await fetch(car ? `/api/admin/cars/${car.id}` : '/api/admin/cars', {
        method: car ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          images,
        }),
      })

      if (response.ok) {
        router.push('/admin/cars')
        router.refresh()
      } else {
        alert('Failed to save car')
      }
    } catch (error) {
      console.error(error)
      alert('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title (English) *</Label>
              <Input id="title" {...register('title')} />
              {errors.title && <p className="text-sm text-red-600">{errors.title.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="titleMn">Title (Mongolian)</Label>
              <Input id="titleMn" {...register('titleMn')} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="brandId">Brand</Label>
                <Select
                  value={watch('brandId') || ''}
                  onValueChange={(value) => {
                    setValue('brandId', value)
                    setValue('modelId', '')
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a brand" />
                  </SelectTrigger>
                  <SelectContent>
                    {brands.map((brand) => (
                      <SelectItem key={brand.id} value={brand.id}>
                        {brand.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="modelId">Model</Label>
                <Select
                  value={watch('modelId') || ''}
                  onValueChange={(value) => setValue('modelId', value)}
                  disabled={!selectedBrandId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={selectedBrandId ? "Select a model" : "Select brand first"} />
                  </SelectTrigger>
                  <SelectContent>
                    {models.map((model) => (
                      <SelectItem key={model.id} value={model.id}>
                        {model.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="make">Make (Manual)</Label>
                <Input id="make" {...register('make')} placeholder="Or enter manually" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">Model (Manual)</Label>
                <Input id="model" {...register('model')} placeholder="Or enter manually" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="year">Year *</Label>
                <Input id="year" type="number" {...register('year')} />
                {errors.year && <p className="text-sm text-red-600">{errors.year.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="mileage">Mileage (km) *</Label>
                <Input id="mileage" type="number" {...register('mileage')} />
                {errors.mileage && <p className="text-sm text-red-600">{errors.mileage.message}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description (English)</Label>
              <Textarea id="description" {...register('description')} rows={4} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="descriptionMn">Description (Mongolian)</Label>
              <Textarea id="descriptionMn" {...register('descriptionMn')} rows={4} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Details & Pricing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price *</Label>
                <Input id="price" type="number" step="0.01" {...register('price')} />
                {errors.price && <p className="text-sm text-red-600">{errors.price.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Select
                  value={watch('currency')}
                  onValueChange={(value) => setValue('currency', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MNT">MNT (₮)</SelectItem>
                    <SelectItem value="USD">USD ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="fuelType">Fuel Type *</Label>
              <Select
                value={watch('fuelType')}
                onValueChange={(value) => setValue('fuelType', value as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PETROL">Petrol</SelectItem>
                  <SelectItem value="DIESEL">Diesel</SelectItem>
                  <SelectItem value="ELECTRIC">Electric</SelectItem>
                  <SelectItem value="HYBRID">Hybrid</SelectItem>
                  <SelectItem value="LPG">LPG</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="transmission">Transmission *</Label>
              <Select
                value={watch('transmission')}
                onValueChange={(value) => setValue('transmission', value as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MANUAL">Manual</SelectItem>
                  <SelectItem value="AUTOMATIC">Automatic</SelectItem>
                  <SelectItem value="CVT">CVT</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bodyType">Body Type *</Label>
              <Select
                value={watch('bodyType')}
                onValueChange={(value) => setValue('bodyType', value as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SEDAN">Sedan</SelectItem>
                  <SelectItem value="SUV">SUV</SelectItem>
                  <SelectItem value="HATCHBACK">Hatchback</SelectItem>
                  <SelectItem value="COUPE">Coupe</SelectItem>
                  <SelectItem value="WAGON">Wagon</SelectItem>
                  <SelectItem value="PICKUP">Pickup</SelectItem>
                  <SelectItem value="VAN">Van</SelectItem>
                  <SelectItem value="MINIVAN">Minivan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <Input id="color" {...register('color')} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="engineSize">Engine Size</Label>
                <Input id="engineSize" {...register('engineSize')} placeholder="e.g., 2.0L" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" {...register('location')} placeholder="City/Province" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Contact Phone</Label>
              <Input id="phone" type="tel" {...register('phone')} placeholder="e.g., +976 99112233" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
              <Select
                value={watch('status')}
                onValueChange={(value) => setValue('status', value as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="SOLD">Sold</SelectItem>
                  <SelectItem value="DRAFT">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="featured"
                checked={watch('featured')}
                onChange={(e) => setValue('featured', e.target.checked)}
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="featured">Featured Listing</Label>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Images</CardTitle>
        </CardHeader>
        <CardContent>
          <ImageUpload images={images} onChange={setImages} />
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : car ? 'Update Car' : 'Create Car'}
        </Button>
      </div>
    </form>
  )
}

