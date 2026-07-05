import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'
import { Car as CarIcon, Fuel, Gauge, Calendar, MapPin } from 'lucide-react'

interface CarCardProps {
  car: {
    id: string
    title: string
    titleMn?: string | null
    make: string
    model: string
    year: number
    price: number
    currency: string
    fuelType: string
    transmission: string
    mileage: number
    featured?: boolean
    images: Array<{ url: string; isPrimary?: boolean }>
  }
}

export function CarCard({ car }: CarCardProps) {
  const image = car.images.find((img) => img.isPrimary) || car.images[0]

  return (
    <Link href={`/cars/${car.id}`}>
      <Card className="group relative overflow-hidden border-0 bg-white shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
          {image ? (
            <Image
              src={image.url}
              alt={car.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
              <CarIcon className="h-16 w-16 text-gray-400" />
            </div>
          )}
          {car.featured && (
            <Badge className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-lg border-0">
              ⭐ Онцлох
            </Badge>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
        <CardContent className="p-5">
          <div className="space-y-3">
            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
                {car.title}
              </h3>
              {car.titleMn && (
                <p className="text-sm text-gray-500 line-clamp-1">
                  {car.titleMn}
                </p>
              )}
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="h-4 w-4 text-blue-500" />
              <span className="font-medium">{car.year}</span>
              <span className="text-gray-300">•</span>
              <span className="text-gray-500">{car.make} {car.model}</span>
            </div>

            <div className="flex items-center gap-4 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-1.5 text-xs text-gray-600">
                <Gauge className="h-4 w-4 text-blue-500" />
                <span className="font-medium">{car.mileage.toLocaleString()} km</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-600">
                <Fuel className="h-4 w-4 text-green-500" />
                <span className="font-medium">{car.fuelType}</span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-2xl font-semibold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                {formatCurrency(car.price, car.currency)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

