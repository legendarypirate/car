'use client'

import { useState } from 'react'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'
import { ExternalLink } from 'lucide-react'

interface LoanCalculatorProps {
  price: number
  currency?: string
  defaultDownPayment?: number
  defaultTerm?: number
  defaultApr?: number
}

export function LoanCalculator({ 
  price, 
  currency = 'USD',
  defaultDownPayment = 20000,
  defaultTerm = 60,
  defaultApr = 6.2
}: LoanCalculatorProps) {
  const [downPayment, setDownPayment] = useState(defaultDownPayment)
  const [termMonths, setTermMonths] = useState(defaultTerm)
  const [apr, setApr] = useState(defaultApr)

  const calculateMonthlyPayment = (principal: number, rate: number, months: number): number => {
    if (rate === 0) return principal / months
    const monthlyRate = rate / 100 / 12
    return principal * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1)
  }

  const principal = price - downPayment
  const monthlyPayment = calculateMonthlyPayment(principal, apr, termMonths)

  const maxDownPayment = Math.floor(price * 0.9) // Max 90% down payment
  const minDownPayment = Math.floor(price * 0.1) // Min 10% down payment

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-bold mb-4">Зээлийн тооцоолуур</h3>
      <div className="space-y-6">
        <a 
          href="/financing" 
          className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
        >
          Урьдчилан зөвшөөрөл авах
          <ExternalLink className="h-4 w-4" />
        </a>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">Урьдчилгаа</label>
            <span className="text-sm font-semibold text-gray-900" suppressHydrationWarning>
              {formatCurrency(downPayment, currency)}
            </span>
          </div>
          <Slider
            value={[downPayment]}
            onValueChange={(value) => setDownPayment(value[0])}
            min={minDownPayment}
            max={maxDownPayment}
            step={1000}
            className="w-full"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">Хугацаа (Сар)</label>
            <span className="text-sm font-semibold text-gray-900">{termMonths} Сар</span>
          </div>
          <Slider
            value={[termMonths]}
            onValueChange={(value) => setTermMonths(value[0])}
            min={12}
            max={84}
            step={12}
            className="w-full"
          />
        </div>

        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-gray-600">Тооцоолсон сарын төлбөр</span>
            <span className="text-2xl font-semibold text-blue-600" suppressHydrationWarning>
              {formatCurrency(monthlyPayment, currency)}/сар
            </span>
          </div>
          <p className="text-xs text-gray-500">{apr}% жилийн хүүтэй</p>
        </div>
      </div>
    </div>
  )
}

