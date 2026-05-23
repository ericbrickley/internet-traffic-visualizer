# Internet Traffic Visualizer

A living visualization of internet topology and traffic flow.

## Vision

This project aims to create a real-time, animated visualization of internet traffic using:

- Force-directed graphs
- Public internet telemetry
- BGP topology data
- Internet exchange traffic statistics
- Simulated and live traffic streams
- 2D and 3D rendering

The long-term goal is to make the internet feel alive:

- Nodes pulse with traffic
- Edges glow with bandwidth
- Regions brighten and dim with activity
- Attack storms and outages become visible
- Global network structure emerges organically

## Current Prototype

The current prototype includes:

- Animated force-directed graph
- Synthetic traffic simulation
- Traffic pulse rendering
- Dynamic node motion
- Canvas-based rendering

## Quick Start

```bash
cd frontend
npm install
npm run dev
```

Then open:

```text
http://localhost:5173
```

## Planned Features

### Phase 1 - Local Prototype

- Simulated traffic generator
- Force-directed graph rendering
- Live node movement physics
- Traffic pulse animation
- Node clustering
- Zoom/pan controls

### Phase 2 - Public Telemetry

- Cloudflare Radar integration
- IXP traffic ingestion
- Public BGP feeds
- ASN relationship mapping
- Country-level traffic estimation

### Phase 3 - Global Visualization

- 3D world rendering
- Internet weather effects
- Attack visualization
- Protocol overlays
- Historical playback
- Time scrubbing

## Proposed Stack

### Frontend

- React
- TypeScript
- Three.js
- D3 Force Simulation
- Zustand

### Backend

- Python
- FastAPI
- WebSockets
- NetworkX

### Data Sources

- Cloudflare Radar
- RIPE RIS
- RouteViews
- CAIDA
- Public IXP statistics

## Visualization Concepts

### Nodes

Represent:

- Autonomous systems (ASNs)
- Countries
- Data centers
- Routers
- Services
- Devices

### Edges

Represent:

- Routing relationships
- Traffic paths
- Network links
- Estimated flows

### Visual Encoding

- Thickness = bandwidth
- Glow = activity
- Color = protocol or region
- Motion = traffic direction
- Pulse speed = throughput

## MVP Goal

Build a browser-based animated network visualization using simulated data first.

Then progressively replace synthetic traffic with real-world telemetry.

## Inspiration

- Neural networks
- Galaxy maps
- Cyberpunk HUDs
- Biological systems
- Weather radar
- Network observatories

## Future Ideas

- VR mode
- Real-time cyberattack overlay
- AI anomaly detection
- ISP-level traffic estimation
- Home lab integration
- Dark mode command center UI
- Historical internet replay

## Development

Current structure:

```text
frontend/
  src/
backend/
data/
docs/
```

## License

MIT
