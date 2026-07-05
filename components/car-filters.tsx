'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { RangeSlider } from '@/components/ui/range-slider'
import { Search, X, Filter } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CarFiltersProps {
  onFilterChange: (filters: any) => void
  makes: string[]
  models?: string[]
  colors?: string[]
  locations?: string[]
  initialFilters?: any
  fuelTypeCounts?: Record<string, number>
}

export function CarFilters({ onFilterChange, makes, models = [], colors = [], locations = [], initialFilters = {}, fuelTypeCounts = {} }: CarFiltersProps) {
  const [search, setSearch] = useState(initialFilters.search || '')
  const [make, setMake] = useState(initialFilters.make || '')
  const [model, setModel] = useState(initialFilters.model || '')
  const [minPrice, setMinPrice] = useState(initialFilters.minPrice ? parseInt(initialFilters.minPrice) : 15000)
  const [maxPrice, setMaxPrice] = useState(initialFilters.maxPrice ? parseInt(initialFilters.maxPrice) : 85000)
  const [bodyTypes, setBodyTypes] = useState<string[]>(initialFilters.bodyType ? [initialFilters.bodyType] : [])
  const [fuelType, setFuelType] = useState(initialFilters.fuelType || '')
  const [color, setColor] = useState(initialFilters.color || '')
  const [sellerType, setSellerType] = useState(initialFilters.sellerType || 'all')
  const isSyncingRef = useRef(false)

  // Color options
  const colorOptions = [
    { name: 'Хар', value: 'black', hex: '#000000' },
    { name: 'Цагаан', value: 'white', hex: '#FFFFFF' },
    { name: 'Саарал', value: 'gray', hex: '#808080' },
    { name: 'Улаан', value: 'red', hex: '#FF0000' },
    { name: 'Цэнхэр', value: 'blue', hex: '#0000FF' },
    { name: 'Ногоон', value: 'green', hex: '#008000' },
  ]

  // Body type options
  const bodyTypeOptions = [
    { value: 'SUV', label: 'SUV' },
    { value: 'SEDAN', label: 'Седан' },
    { value: 'COUPE', label: 'Купэ' },
    { value: 'HATCHBACK', label: 'Хэтчбек' },
  ]

  // Fuel type options
  const fuelTypeOptions = [
    { value: 'ELECTRIC', label: 'Цахилгаан', count: fuelTypeCounts['ELECTRIC'] || 142 },
    { value: 'HYBRID', label: 'Холимог', count: fuelTypeCounts['HYBRID'] || 89 },
    { value: 'PETROL', label: 'Бензин', count: fuelTypeCounts['PETROL'] || 412 },
  ]

  // Get current year for year filter
  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i)

  const handleFilterChange = useCallback(() => {
    if (!isSyncingRef.current) {
      const filters: any = {
        search,
        make,
        model,
        minPrice: minPrice.toString(),
        maxPrice: maxPrice.toString(),
        color,
        sellerType: sellerType !== 'all' ? sellerType : undefined,
      }
      
      if (bodyTypes.length > 0) {
        filters.bodyType = bodyTypes[0] // For now, use first selected body type
      }
      
      if (fuelType) {
        filters.fuelType = fuelType
      }
      
      onFilterChange(filters)
    }
  }, [search, make, model, minPrice, maxPrice, bodyTypes, fuelType, color, sellerType, onFilterChange])

  // Sync with initialFilters prop when it changes (only sync from prop, not from internal state)
  const prevInitialFiltersRef = useRef<string>('')
  
  useEffect(() => {
    const currentFiltersStr = JSON.stringify(initialFilters)
    if (prevInitialFiltersRef.current !== currentFiltersStr) {
      prevInitialFiltersRef.current = currentFiltersStr
      isSyncingRef.current = true
      setSearch(initialFilters.search || '')
      setMake(initialFilters.make || '')
      setModel(initialFilters.model || '')
      setMinPrice(initialFilters.minPrice ? parseInt(initialFilters.minPrice) : 15000)
      setMaxPrice(initialFilters.maxPrice ? parseInt(initialFilters.maxPrice) : 85000)
      setBodyTypes(initialFilters.bodyType ? [initialFilters.bodyType] : [])
      setFuelType(initialFilters.fuelType || '')
      setColor(initialFilters.color || '')
      setSellerType(initialFilters.sellerType || 'all')
      // Reset syncing flag after state updates
      setTimeout(() => {
        isSyncingRef.current = false
      }, 0)
    }
  }, [initialFilters])

  // Watch for filter changes and update parent
  useEffect(() => {
    handleFilterChange()
  }, [handleFilterChange])

  const toggleBodyType = (type: string) => {
    setBodyTypes(prev => {
      const newBodyTypes = prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
      return newBodyTypes
    })
  }

  const handlePriceChange = ([min, max]: [number, number]) => {
    setMinPrice(min)
    setMaxPrice(max)
  }

  // Trigger filter change when bodyTypes change
  useEffect(() => {
    if (!isSyncingRef.current) {
      handleFilterChange()
    }
  }, [bodyTypes, handleFilterChange])

  // Trigger filter change when price changes
  useEffect(() => {
    if (!isSyncingRef.current) {
      handleFilterChange()
    }
  }, [minPrice, maxPrice, handleFilterChange])

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input
          placeholder="Үйлдвэр, загвар хайх..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onBlur={handleFilterChange}
          className="pl-10 bg-gray-50 rounded-lg border-gray-200"
        />
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label className="text-xs font-semibold text-gray-900">ҮНИЙН ХУВЬСАЛ</Label>
        <div className="px-1">
          <div className="mb-2 text-xs font-medium text-gray-900">
            {minPrice >= 1000 ? `$${(minPrice / 1000).toFixed(0)}k` : `$${minPrice.toLocaleString()}`} - {maxPrice >= 1000 ? `$${(maxPrice / 1000).toFixed(0)}k` : `$${maxPrice.toLocaleString()}`}
          </div>
          <RangeSlider
            min={0}
            max={250000}
            step={1000}
            value={[minPrice, maxPrice]}
            onValueChange={handlePriceChange}
          />
          <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
            <span>$0</span>
            <span>$250k+</span>
          </div>
        </div>
      </div>

      {/* Body Style */}
      <div className="space-y-3">
        <Label className="text-xs font-semibold text-gray-900">ТӨРӨЛ</Label>
        <div className="space-y-2">
          {bodyTypeOptions.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition-colors"
            >
              <input
                type="checkbox"
                checked={bodyTypes.includes(option.value)}
                onChange={() => toggleBodyType(option.value)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-xs text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Fuel Type */}
      <div className="space-y-3">
        <Label className="text-xs font-semibold text-gray-900">ТҮЛШНИЙ ТӨРӨЛ</Label>
        <div className="space-y-2">
          {fuelTypeOptions.map((option) => (
            <label
              key={option.value}
              className="flex items-center justify-between cursor-pointer hover:text-blue-600 transition-colors group"
            >
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="fuelType"
                  value={option.value}
                  checked={fuelType === option.value}
                  onChange={(e) => {
                    setFuelType(e.target.value)
                    handleFilterChange()
                  }}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="text-xs text-gray-700 group-hover:text-blue-600">{option.label}</span>
              </div>
              <span className="text-xs text-gray-500">({option.count})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Exterior Color */}
      <div className="space-y-3">
        <Label className="text-xs font-semibold text-gray-900">ГАДААД ӨНГӨ</Label>
        <div className="flex flex-wrap gap-2">
          {colorOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                setColor(color === option.value ? '' : option.value)
                handleFilterChange()
              }}
              className={cn(
                "w-7 h-7 rounded-full border-2 transition-all hover:scale-110",
                color === option.value
                  ? "border-blue-600 ring-2 ring-blue-200"
                  : "border-gray-300 hover:border-gray-400"
              )}
              style={{ backgroundColor: option.hex }}
              title={option.name}
            />
          ))}
        </div>
      </div>

      {/* Seller Type */}
      <div className="space-y-3">
        <Label className="text-xs font-semibold text-gray-900">Борлуулагчийн төрөл</Label>
        <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
          {['all', 'dealer', 'private'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => {
                setSellerType(type)
                handleFilterChange()
              }}
              className={cn(
                "flex-1 px-2 py-1.5 text-xs font-medium rounded-md transition-colors",
                sellerType === type
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              )}
            >
              {type === 'all' ? 'Бүгд' : type === 'dealer' ? 'Дилер' : 'Хувийн'}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
