import { useRef, useState, useEffect } from 'react';
import './RouletteWheel.css';

const MEAL_COLORS = {
  'Breakfast': '#FF6B6B',
  'Lunch': '#4ECDC4',
  'Dinner': '#45B7D1',
  'All': '#96CEB4'
};

export default function RouletteWheel({ items, onSpinComplete, isSpinning, onSpinStart }) {
  const canvasRef = useRef(null);
  const [rotation, setRotation] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const animationRef = useRef(null);

  useEffect(() => {
    if (items.length > 0) {
      drawWheel();
    }
  }, [items, rotation]);

  const drawWheel = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 10;
    const sliceAngle = (2 * Math.PI) / items.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);

    items.forEach((item, i) => {
      const startAngle = i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      // Draw slice
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, startAngle, endAngle);
      ctx.closePath();

      // Color based on meal type
      const color = MEAL_COLORS[item.meal_category] || '#96CEB4';
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = 'white';
      ctx.font = 'bold 14px system-ui';
      ctx.shadowColor = 'rgba(0,0,0,0.3)';
      ctx.shadowBlur = 4;
      
      const text = item.name.length > 15 ? item.name.substring(0, 15) + '...' : item.name;
      ctx.fillText(text, radius - 20, 5);
      ctx.restore();
    });

    ctx.restore();

    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
    ctx.fillStyle = '#2d3748';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Draw pointer
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - radius - 10);
    ctx.lineTo(centerX - 15, centerY - radius + 20);
    ctx.lineTo(centerX + 15, centerY - radius + 20);
    ctx.closePath();
    ctx.fillStyle = '#e53e3e';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  const spin = () => {
    if (isSpinning || items.length === 0) return;
    
    onSpinStart();
    
    const spins = 5 + Math.random() * 5; // 5-10 full rotations
    const randomOffset = Math.random() * 2 * Math.PI;
    const targetRotation = rotation + spins * 2 * Math.PI + randomOffset;
    const duration = 4000; // 4 seconds
    const startTime = performance.now();
    const startRotation = rotation;

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentRotation = startRotation + (targetRotation - startRotation) * easeOut;
      
      setRotation(currentRotation);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        // Determine winner
        const normalizedRotation = currentRotation % (2 * Math.PI);
        const sliceAngle = (2 * Math.PI) / items.length;
        // The pointer is at the top (12 o'clock position), which is -PI/2 in standard math
        const pointerAngle = (2 * Math.PI - normalizedRotation + Math.PI / 2) % (2 * Math.PI);
        const winnerIndex = Math.floor(pointerAngle / sliceAngle) % items.length;
        setSelectedIndex(winnerIndex);
        onSpinComplete(items[winnerIndex]);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  if (items.length === 0) {
    return (
      <div className="wheel-empty">
        <div className="wheel-placeholder">
          <span className="wheel-icon">🎡</span>
          <p>No recipes available</p>
          <p className="wheel-hint">Add some recipes to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="wheel-container" onClick={spin}>
      <canvas
        ref={canvasRef}
        width={350}
        height={350}
        className="wheel-canvas"
      />
      {isSpinning && (
        <div className="spinning-overlay">
          <span>Spinning...</span>
        </div>
      )}
    </div>
  );
}
