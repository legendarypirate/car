'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { CarCard } from '@/components/car-card'
import { CarFilters } from '@/components/car-filters'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Car, Bell, X, ChevronRight } from 'lucide-react'

export default function CarsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [cars, setCars] = useState<any[]>([])
  const [makes, setMakes] = useState<string[]>([])
  const [locations, setLocations] = useState<string[]>([])
  const [colors, setColors] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [filters, setFilters] = useState<any>({})
  const [selectedCars, setSelectedCars] = useState<Set<string>>(new Set())
  const [totalResults, setTotalResults] = useState(0)
  const [sortBy, setSortBy] = useState('relevance')

  // Initialize filters from URL params
  useEffect(() => {
    const urlFilters: any = {}
    searchParams.forEach((value, key) => {
      if (key !== 'page' && key !== 'sort') {
        urlFilters[key] = value
      }
    })
    setFilters(urlFilters)
    const urlPage = searchParams.get('page')
    if (urlPage) {
      setPage(parseInt(urlPage))
    } else {
      setPage(1)
    }
    const urlSort = searchParams.get('sort')
    if (urlSort) {
      setSortBy(urlSort)
    } else {
      setSortBy('relevance')
    }
  }, [searchParams])

  const fetchCars = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value as string)
      })
      params.append('page', page.toString())
      params.append('limit', '12')
      if (sortBy) params.append('sort', sortBy)

      const res = await fetch(`/api/cars?${params}`)
      const data = await res.json()
      setCars(data.cars || [])
      setMakes(data.filters?.makes || [])
      setLocations(data.filters?.locations || [])
      setColors(data.filters?.colors || [])
      setTotalPages(data.pagination?.pages || 1)
      setTotalResults(data.pagination?.total || 0)
    } catch (error) {
      console.error('Error fetching cars:', error)
    } finally {
      setLoading(false)
    }
  }, [filters, page, sortBy])

  useEffect(() => {
    fetchCars()
  }, [fetchCars])

  const handleFilterChange = useCallback((newFilters: any) => {
    // Clean up empty values
    const cleanedFilters: any = {}
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value && value !== '' && value !== 'all') {
        cleanedFilters[key] = value
      }
    })
    setFilters(cleanedFilters)
    setPage(1)
    const params = new URLSearchParams()
    Object.entries(cleanedFilters).forEach(([key, value]) => {
      params.append(key, value as string)
    })
    if (sortBy && sortBy !== 'relevance') {
      params.append('sort', sortBy)
    }
    router.push(`/cars?${params}`)
  }, [sortBy, router])

  const toggleCarSelection = (carId: string) => {
    const newSelection = new Set(selectedCars)
    if (newSelection.has(carId)) {
      newSelection.delete(carId)
    } else {
      newSelection.add(carId)
    }
    setSelectedCars(newSelection)
  }

  const removeFilter = (filterKey: string) => {
    const newFilters = { ...filters }
    delete newFilters[filterKey]
    handleFilterChange(newFilters)
  }

  const getActiveFilters = () => {
    const active: Array<{ key: string; label: string; value: string }> = []
    if (filters.bodyType) active.push({ key: 'bodyType', label: filters.bodyType, value: filters.bodyType })
    if (filters.minPrice || filters.maxPrice) {
      const min = filters.minPrice ? `$${parseInt(filters.minPrice).toLocaleString()}` : '$0'
      const max = filters.maxPrice ? `$${parseInt(filters.maxPrice).toLocaleString()}` : '$250k+'
      active.push({ key: 'price', label: `${min} - ${max}`, value: `${filters.minPrice || ''}-${filters.maxPrice || ''}` })
    }
    if (filters.fuelType) {
      const fuelLabels: Record<string, string> = {
        'ELECTRIC': 'Цахилгаан',
        'HYBRID': 'Холимог',
        'PETROL': 'Бензин',
        'DIESEL': 'Дизель'
      }
      active.push({ key: 'fuelType', label: fuelLabels[filters.fuelType] || filters.fuelType, value: filters.fuelType })
    }
    return active
  }

  const activeFilters = getActiveFilters()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-[1920px] px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-blue-600 transition-colors">Нүүр</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/cars" className="hover:text-blue-600 transition-colors">Бараа</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-900">SUV Люкс</span>
          </div>
        </nav>

        <div className="flex gap-6">
          {/* Left Sidebar - Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-4">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-gray-900">Шүүлт</h2>
                  {activeFilters.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleFilterChange({})}
                      className="text-sm text-blue-600 hover:text-blue-700"
                    >
                      Бүгдийг арилгах
                    </Button>
                  )}
                </div>
                <CarFilters 
                  onFilterChange={handleFilterChange} 
                  makes={makes}
                  locations={locations}
                  colors={colors}
                  initialFilters={filters}
                />
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Page Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-1">Люкс SUV</h1>
                  <p className="text-gray-600">{totalResults.toLocaleString()} Үр дүн</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Bell className="h-4 w-4" />
                    Хайлтыг хадгалах
                  </Button>
                  <Select value={sortBy} onValueChange={(value) => {
                    setSortBy(value)
                    setPage(1)
                    const params = new URLSearchParams()
                    Object.entries(filters).forEach(([key, val]) => {
                      if (val) params.append(key, val as string)
                    })
                    if (value && value !== 'relevance') {
                      params.append('sort', value)
                    }
                    router.push(`/cars?${params}`)
                  }}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Эрэмбэлэх" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="relevance">Холбоотой</SelectItem>
                      <SelectItem value="price-low">Үнэ: Багаас их рүү</SelectItem>
                      <SelectItem value="price-high">Үнэ: Ихээс бага руу</SelectItem>
                      <SelectItem value="year-new">Он: Шинээс эхлээд</SelectItem>
                      <SelectItem value="year-old">Он: Хуучин эхлээд</SelectItem>
                      <SelectItem value="mileage-low">Явсан: Багаас их рүү</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Active Filters */}
              {activeFilters.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {activeFilters.map((filter) => (
                    <Badge
                      key={filter.key}
                      variant="secondary"
                      className="px-3 py-1 text-sm bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 cursor-pointer"
                    >
                      {filter.label}
                      <button
                        onClick={() => {
                          if (filter.key === 'price') {
                            const newFilters = { ...filters }
                            delete newFilters.minPrice
                            delete newFilters.maxPrice
                            handleFilterChange(newFilters)
                          } else {
                            removeFilter(filter.key)
                          }
                        }}
                        className="ml-2 hover:text-blue-900"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Car Grid */}
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-lg text-gray-600">Уншиж байна...</div>
              </div>
            ) : cars.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {cars.map((car) => (
                    <div key={car.id} className="relative">
                      <div className="absolute top-4 right-4 z-10">
                        <label className="flex items-center gap-2 cursor-pointer bg-white/90 backdrop-blur-sm px-3 py-2 rounded-md shadow-sm hover:bg-white transition-colors">
                          <input
                            type="checkbox"
                            checked={selectedCars.has(car.id)}
                            onChange={() => toggleCarSelection(car.id)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <span className="text-xs font-medium text-gray-700">ХАРЬЦУУЛАХ</span>
                        </label>
                      </div>
                      <CarCard car={car} />
                    </div>
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-4">
                    <Button
                      variant="outline"
                      disabled={page === 1}
                      onClick={() => {
                        const newPage = page - 1
                        setPage(newPage)
                        const params = new URLSearchParams()
                        Object.entries(filters).forEach(([key, value]) => {
                          if (value) params.append(key, value as string)
                        })
                        if (newPage > 1) params.append('page', newPage.toString())
                        if (sortBy && sortBy !== 'relevance') {
                          params.append('sort', sortBy)
                        }
                        router.push(`/cars?${params}`)
                      }}
                    >
                      Өмнөх
                    </Button>
                    <span className="text-sm text-gray-600">
                      Хуудас {page} / {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      disabled={page === totalPages}
                      onClick={() => {
                        const newPage = page + 1
                        setPage(newPage)
                        const params = new URLSearchParams()
                        Object.entries(filters).forEach(([key, value]) => {
                          if (value) params.append(key, value as string)
                        })
                        params.append('page', newPage.toString())
                        if (sortBy && sortBy !== 'relevance') {
                          params.append('sort', sortBy)
                        }
                        router.push(`/cars?${params}`)
                      }}
                    >
                      Дараах
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12">
                <Car className="h-16 w-16 text-gray-400" />
                <p className="mt-4 text-lg text-gray-600">Машин олдсонгүй</p>
                <p className="text-sm text-gray-500">Шүүлтээ тохируулж үзнэ үү</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Comparison Overlay */}
      {selectedCars.size > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-t border-gray-800 shadow-2xl">
          <div className="mx-auto max-w-[1920px] px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Car className="h-5 w-5 text-white" />
                  <span className="text-white font-medium">
                    {selectedCars.size} {selectedCars.size === 1 ? 'Машин' : 'Машин'} Сонгогдсон
                  </span>
                </div>
                <div className="flex gap-2">
                  {Array.from(selectedCars).slice(0, 2).map((carId) => {
                    const car = cars.find(c => c.id === carId)
                    return car ? (
                      <div key={carId} className="w-12 h-12 rounded bg-gray-700 flex items-center justify-center">
                        <Car className="h-6 w-6 text-gray-400" />
                      </div>
                    ) : null
                  })}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  onClick={() => router.push(`/compare?cars=${Array.from(selectedCars).join(',')}`)}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  ОДОО ХАРЬЦУУЛАХ
                </Button>
                <button
                  onClick={() => setSelectedCars(new Set())}
                  className="text-gray-400 hover:text-white transition-colors p-2"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

