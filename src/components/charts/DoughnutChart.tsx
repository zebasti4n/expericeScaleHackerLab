'use client'

import React from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

interface DoughnutChartProps {
  title: string
  data: {
    labels: string[]
    datasets: {
      data: number[]
      backgroundColor: string[]
      borderColor: string[]
      borderWidth: number
    }[]
  }
  centerText?: string
  centerSubtext?: string
  height?: number
}

export default function DoughnutChart({ 
  title, 
  data, 
  centerText, 
  centerSubtext, 
  height = 300 
}: DoughnutChartProps) {
  const plugins = [
    {
      id: 'centerText',
      beforeDraw: function(chart: any) {
        if (centerText) {
          const { width, height, ctx } = chart
          ctx.restore()
          
          const fontSize = 24
          const subFontSize = 14
          ctx.font = `bold ${fontSize}px Inter, sans-serif`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillStyle = '#111827'
          
          const textX = width / 2
          const textY = centerSubtext ? height / 2 - 10 : height / 2
          
          ctx.fillText(centerText, textX, textY)
          
          if (centerSubtext) {
            ctx.font = `${subFontSize}px Inter, sans-serif`
            ctx.fillStyle = '#6B7280'
            ctx.fillText(centerSubtext, textX, textY + 25)
          }
          
          ctx.save()
        }
      }
    }
  ]

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            family: 'Inter, sans-serif'
          },
          generateLabels: function(chart: any) {
            const data = chart.data
            if (data.labels.length && data.datasets.length) {
              return data.labels.map((label: string, i: number) => {
                const value = data.datasets[0].data[i]
                const total = data.datasets[0].data.reduce((a: number, b: number) => a + b, 0)
                const percentage = ((value / total) * 100).toFixed(1)
                
                return {
                  text: `${label} (${percentage}%)`,
                  fillStyle: data.datasets[0].backgroundColor[i],
                  strokeStyle: data.datasets[0].borderColor[i],
                  lineWidth: data.datasets[0].borderWidth,
                  index: i
                }
              })
            }
            return []
          }
        }
      },
      title: {
        display: !!title,
        text: title,
        font: {
          size: 16,
          weight: 'bold' as const,
          family: 'Inter, sans-serif'
        },
        padding: {
          bottom: 20
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: '#374151',
        borderWidth: 1,
        cornerRadius: 8,
        callbacks: {
          label: function(context: any) {
            const label = context.label || ''
            const value = context.parsed
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0)
            const percentage = ((value / total) * 100).toFixed(1)
            return `${label}: ${value.toLocaleString()} (${percentage}%)`
          }
        }
      }
    }
  }

  return (
    <div style={{ height: `${height}px` }}>
      <Doughnut data={data} options={options} plugins={plugins} />
    </div>
  )
}
