import { CarForm } from '@/components/admin/car-form'

export default function NewCarPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add New Car</h1>
        <p className="text-gray-600">Create a new car listing</p>
      </div>
      <CarForm />
    </div>
  )
}

