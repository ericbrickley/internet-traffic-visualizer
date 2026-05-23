import { useEffect, useRef } from 'react'

function random(min, max) {
  return Math.random() * (max - min) + min
}

function makeNodes(count, width, height) {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    x: random(0, width),
    y: random(0, height),
    vx: random(-0.5, 0.5),
    vy: random(-0.5, 0.5),
    size: random(2, 8),
    traffic: random(0.2, 1)
  }))
}

function makeEdges(nodes, count) {
  return Array.from({ length: count }).map(() => ({
    source: nodes[Math.floor(Math.random() * nodes.length)],
    target: nodes[Math.floor(Math.random() * nodes.length)],
    volume: random(0.1, 1)
  }))
}

export default function App() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let width = window.innerWidth
    let height = window.innerHeight

    canvas.width = width
    canvas.height = height

    const nodes = makeNodes(60, width, height)
    const edges = makeEdges(nodes, 120)

    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    window.addEventListener('resize', resize)

    function stepPhysics() {
      for (const node of nodes) {
        for (const other of nodes) {
          if (node === other) continue

          const dx = node.x - other.x
          const dy = node.y - other.y
          const distSq = dx * dx + dy * dy + 0.01

          const force = 40 / distSq

          node.vx += (dx / Math.sqrt(distSq)) * force * 0.01
          node.vy += (dy / Math.sqrt(distSq)) * force * 0.01
        }
      }

      for (const edge of edges) {
        const dx = edge.target.x - edge.source.x
        const dy = edge.target.y - edge.source.y

        edge.source.vx += dx * 0.0001
        edge.source.vy += dy * 0.0001

        edge.target.vx -= dx * 0.0001
        edge.target.vy -= dy * 0.0001
      }

      for (const node of nodes) {
        node.x += node.vx
        node.y += node.vy

        node.vx *= 0.98
        node.vy *= 0.98

        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height)

      ctx.fillStyle = '#020617'
      ctx.fillRect(0, 0, width, height)

      for (const edge of edges) {
        ctx.beginPath()
        ctx.moveTo(edge.source.x, edge.source.y)
        ctx.lineTo(edge.target.x, edge.target.y)

        ctx.strokeStyle = `rgba(0,180,255,${edge.volume})`
        ctx.lineWidth = edge.volume * 2
        ctx.stroke()

        const pulse = (Date.now() * 0.001 * edge.volume) % 1

        const px = edge.source.x + (edge.target.x - edge.source.x) * pulse
        const py = edge.source.y + (edge.target.y - edge.source.y) * pulse

        ctx.beginPath()
        ctx.arc(px, py, 2 + edge.volume * 3, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(255,255,255,0.8)'
        ctx.fill()
      }

      for (const node of nodes) {
        const glow = 10 + node.traffic * 20

        const gradient = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          glow
        )

        gradient.addColorStop(0, 'rgba(0,255,200,1)')
        gradient.addColorStop(1, 'rgba(0,255,200,0)')

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(node.x, node.y, glow, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2)
        ctx.fillStyle = '#7dd3fc'
        ctx.fill()
      }

      ctx.fillStyle = 'white'
      ctx.font = '16px Arial'
      ctx.fillText('Internet Traffic Visualizer Prototype', 20, 30)
      ctx.fillText('Synthetic traffic simulation', 20, 52)
    }

    function animate() {
      stepPhysics()
      draw()
      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} />
}
