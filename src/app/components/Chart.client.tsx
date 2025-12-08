'use client'
import { useEffect, useRef } from 'react'
import { Chart, registerables } from 'chart.js'
Chart.register(...registerables)

interface TimeseriesChartProps {
  timeseries: { minute: string; tx_volume: number }[]
}

export default function TimeseriesChart({ timeseries }: TimeseriesChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return
    const ctx = canvasRef.current.getContext('2d')
    if (!ctx) return

    const labels = timeseries.map(t => new Date(t.minute).toLocaleTimeString())
    const values = timeseries.map(t => t.tx_volume)

    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Volume',
            data: values,
            borderColor: '#0ea5e9', // Tailwind sky-500
            backgroundColor: 'rgba(14, 165, 233, 0.2)',
            tension: 0.3,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true },
        },
      },
    })

    return () => chart.destroy()
  }, [timeseries])

  return <canvas ref={canvasRef} height={100} />
}
