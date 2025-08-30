import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChartData } from '../data/appData';

interface ChartProps {
  data: ChartData[];
}

const Chart: React.FC<ChartProps> = ({ data }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drawChart = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    if (!ctx) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Configuration
    const padding = { top: 30, right: 20, bottom: 30, left: 40 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    // Find max value for scaling
    const maxDownloads = Math.max(...data.map(d => d.downloads));
    const maxUsers = Math.max(...data.map(d => d.users));
    const maxValue = Math.max(maxDownloads, maxUsers);
    
    // Draw axes
    ctx.beginPath();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    
    // Y-axis
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, height - padding.bottom);
    
    // X-axis
    ctx.moveTo(padding.left, height - padding.bottom);
    ctx.lineTo(width - padding.right, height - padding.bottom);
    ctx.stroke();
    
    // Draw grid lines
    const gridLines = 5;
    ctx.beginPath();
    ctx.strokeStyle = '#f1f5f9';
    
    for (let i = 0; i <= gridLines; i++) {
      const y = padding.top + (chartHeight / gridLines) * i;
      ctx.moveTo(padding.left, y);
      ctx.lineTo(width - padding.right, y);
      
      // Draw y-axis labels
      const value = Math.round(maxValue - (maxValue / gridLines) * i);
      ctx.fillStyle = '#64748b';
      ctx.font = '10px Arial';
      ctx.textAlign = 'right';
      ctx.fillText(value >= 1000 ? `${(value / 1000).toFixed(0)}k` : `${value}`, padding.left - 5, y + 3);
    }
    ctx.stroke();
    
    // Draw x-axis labels
    ctx.fillStyle = '#64748b';
    ctx.font = '10px Arial';
    ctx.textAlign = 'center';
    
    const barWidth = chartWidth / data.length / 3;
    data.forEach((item, i) => {
      const x = padding.left + (i * chartWidth / data.length) + chartWidth / data.length / 2;
      ctx.fillText(item.month, x, height - padding.bottom + 15);
    });
    
    // Draw Downloads bars
    data.forEach((item, i) => {
      const x = padding.left + (i * chartWidth / data.length) + chartWidth / data.length / 2 - barWidth - 2;
      const barHeight = (item.downloads / maxValue) * chartHeight;
      const y = height - padding.bottom - barHeight;
      
      // Draw gradient
      const gradient = ctx.createLinearGradient(x, y, x, height - padding.bottom);
      gradient.addColorStop(0, '#3b82f6');
      gradient.addColorStop(1, '#60a5fa');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, 3);
      ctx.fill();
    });
    
    // Draw Users bars
    data.forEach((item, i) => {
      const x = padding.left + (i * chartWidth / data.length) + chartWidth / data.length / 2 + 2;
      const barHeight = (item.users / maxValue) * chartHeight;
      const y = height - padding.bottom - barHeight;
      
      // Draw gradient
      const gradient = ctx.createLinearGradient(x, y, x, height - padding.bottom);
      gradient.addColorStop(0, '#8b5cf6');
      gradient.addColorStop(1, '#a78bfa');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, 3);
      ctx.fill();
    });
    
    // Legend
    const legendX = width - padding.right - 160;
    const legendY = padding.top + 10;
    
    // Downloads legend
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.rect(legendX, legendY, 12, 12);
    ctx.fill();
    
    ctx.fillStyle = '#1e293b';
    ctx.font = '12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('Téléchargements', legendX + 18, legendY + 10);
    
    // Users legend
    ctx.fillStyle = '#8b5cf6';
    ctx.beginPath();
    ctx.rect(legendX + 110, legendY, 12, 12);
    ctx.fill();
    
    ctx.fillStyle = '#1e293b';
    ctx.fillText('Utilisateurs', legendX + 128, legendY + 10);
  };
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const { width, height } = canvas;
    drawChart(ctx, width, height);
    
    // Responsive chart
    const handleResize = () => {
      if (!canvas || !ctx) return;
      drawChart(ctx, canvas.width, canvas.height);
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [data]);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-md p-6"
    >
      <h3 className="text-lg font-semibold mb-6">Performance mensuelle</h3>
      <div className="w-full h-64">
        <canvas 
          ref={canvasRef} 
          width={800} 
          height={300} 
          className="w-full h-full"
        ></canvas>
      </div>
    </motion.div>
  );
};

export default Chart;
