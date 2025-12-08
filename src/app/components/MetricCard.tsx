'use client'

interface MetricCardProps {
  title: string
  value: string | number
  gradient?: string  
  icon?: string      
  textColor?: string
}

export default function MetricCard({ title, value, gradient = 'from-gray-300 to-gray-500', icon, textColor = 'text-black' }: MetricCardProps) {
  return (
    <div className={`p-6 rounded-2xl shadow-xl bg-gradient-to-r ${gradient} flex items-center space-x-4`}>
      {icon && <div className="text-3xl">{icon}</div>}
      <div>
        <div className={`text-sm font-medium uppercase ${textColor}`}>{title}</div>
        <div className={`text-2xl font-bold ${textColor}`}>{value}</div>
      </div>
    </div>
  )
}
