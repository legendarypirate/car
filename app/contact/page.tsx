'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  CheckCircle2,
  MessageSquare
} from 'lucide-react'

const contactSchema = z.object({
  name: z.string().min(1, 'Нэр шаардлагатай'),
  email: z.string().email('Имэйл хаяг буруу байна'),
  phone: z.string().min(1, 'Утасны дугаар шаардлагатай'),
  subject: z.string().min(1, 'Гарчиг шаардлагатай'),
  message: z.string().min(10, 'Мессеж хамгийн багадаа 10 тэмдэгт байх ёстой'),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitted(true)
        reset()
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        alert('Алдаа гарлаа. Дахин оролдоно уу.')
      }
    } catch (error) {
      console.error('Error submitting contact form:', error)
      alert('Алдаа гарлаа. Дахин оролдоно уу.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-white sm:text-6xl">
              Холбоо барих
            </h1>
            <p className="mx-auto max-w-3xl text-xl text-white/90">
              Бид таны асуулт, санал хүсэлтийг сонсож, туслахдаа баяртай байна. Бидэнтэй холбогдоорой.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">Имэйл</h3>
                  <p className="text-gray-600">info@autoelite.mn</p>
                  <p className="text-gray-600">support@autoelite.mn</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                    <Phone className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">Утас</h3>
                  <p className="text-gray-600">+976 11 123456</p>
                  <p className="text-gray-600">+976 11 123457</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                    <MapPin className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">Хаяг</h3>
                  <p className="text-gray-600">
                    Улаанбаатар хот<br />
                    Сүхбаатар дүүрэг<br />
                    Чингис хааны талбай 1
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                    <Clock className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">Ажлын цаг</h3>
                  <p className="text-gray-600">
                    Даваа - Баасан: 09:00 - 18:00<br />
                    Бямба: 10:00 - 16:00<br />
                    Ням: Амарна
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <MessageSquare className="h-6 w-6" />
                    Бидэнтэй холбогдох
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {submitted ? (
                    <div className="rounded-lg bg-green-50 p-6 text-center">
                      <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-green-600" />
                      <h3 className="mb-2 text-lg font-semibold text-green-900">
                        Амжилттай илгээгдлээ!
                      </h3>
                      <p className="text-green-700">
                        Бид таны мессежийг хүлээн авлаа. Бид удахгүй танд хариу өгөх болно.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="name">Нэр *</Label>
                          <Input
                            id="name"
                            {...register('name')}
                            placeholder="Таны нэр"
                            className={errors.name ? 'border-red-500' : ''}
                          />
                          {errors.name && (
                            <p className="text-sm text-red-600">{errors.name.message}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Имэйл *</Label>
                          <Input
                            id="email"
                            type="email"
                            {...register('email')}
                            placeholder="email@example.com"
                            className={errors.email ? 'border-red-500' : ''}
                          />
                          {errors.email && (
                            <p className="text-sm text-red-600">{errors.email.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Утасны дугаар *</Label>
                          <Input
                            id="phone"
                            {...register('phone')}
                            placeholder="+976 11 123456"
                            className={errors.phone ? 'border-red-500' : ''}
                          />
                          {errors.phone && (
                            <p className="text-sm text-red-600">{errors.phone.message}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subject">Гарчиг *</Label>
                          <Input
                            id="subject"
                            {...register('subject')}
                            placeholder="Асуултын гарчиг"
                            className={errors.subject ? 'border-red-500' : ''}
                          />
                          {errors.subject && (
                            <p className="text-sm text-red-600">{errors.subject.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Мессеж *</Label>
                        <Textarea
                          id="message"
                          {...register('message')}
                          rows={6}
                          placeholder="Таны мессеж энд бичнэ үү..."
                          className={errors.message ? 'border-red-500' : ''}
                        />
                        {errors.message && (
                          <p className="text-sm text-red-600">{errors.message.message}</p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700"
                        disabled={loading}
                      >
                        {loading ? (
                          'Илгээж байна...'
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Илгээх
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>

              {/* Additional Info */}
              <div className="mt-8 rounded-lg bg-blue-50 p-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Түгээмэл асуултууд
                </h3>
                <div className="space-y-4 text-sm text-gray-600">
                  <div>
                    <p className="font-semibold">Машин зарах хүсэлт хэрхэн илгээх вэ?</p>
                    <p>
                      Дээрх маягтыг бөглөж, "Машин зарах" гэсэн гарчиг сонгоно уу. Бид танд удахгүй хариу өгөх болно.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold">Хэр удаан хариу өгөх вэ?</p>
                    <p>
                      Бид 24 цагийн дотор таны асуултанд хариу өгөхөөр хичээдэг. Ажлын өдрүүдэд илүү хурдан хариу өгөх боломжтой.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold">Би машин худалдаж авах зээл авах боломжтой юу?</p>
                    <p>
                      Тийм ээ, бид олон тооны санхүүгийн байгууллагуудтай хамтран ажилладаг. Дэлгэрэнгүй мэдээллийг бидэнтэй холбогдоно уу.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

