# ReactFlow Canvas Application

A modern, interactive canvas-based UI application built with React, ReactFlow, TypeScript, and other cutting-edge technologies. This project demonstrates advanced frontend concepts including state management, data fetching, mock APIs, and responsive design.

![ReactFlow Canvas](./docs/screenshot.png)

## 🚀 Features

### Core Functionality
- ✨ **Interactive Canvas**: Fully interactive ReactFlow-based canvas with zoom, pan, and node manipulation
- 🎯 **Custom Node Types**: Three distinct node types (Service, Trigger, Router) with custom styling and icons
- 📊 **Multi-Selection**: Select multiple nodes using Shift/Ctrl + click or selection box
- ⌨️ **Keyboard Interactions**: Delete nodes using Backspace or Delete keys
- 🎨 **Status Indicators**: Visual status pills showing node states (running, stopped, error)

### Layout & Responsiveness
- 📱 **Responsive Design**: Three-panel layout that adapts to different screen sizes
- 🎛️ **Mobile Drawer**: Right panel becomes a slide-in drawer on mobile devices
- 🖥️ **Top Bar**: Clean navigation header with branding
- 📋 **Left Rail**: Application selector with loading and error states
- 🔍 **Node Inspector**: Detailed node information panel with tabbed interface

### State Management & Data
- 🗃️ **Zustand**: Global UI state management for selections and modal states
- 📡 **TanStack Query**: Data fetching with caching, loading, and error states
- 🎭 **Mock Service Worker (MSW)**: API mocking for development and testing
- 🔄 **Real-time Sync**: Concurrency slider and input field stay perfectly synced

## 🛠️ Tech Stack

### Required Technologies
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TypeScript (strict)** - Type-safe development
- **ReactFlow (@xyflow/react)** - Canvas and node management
- **shadcn/ui** - UI component primitives
- **TanStack Query** - Server state management
- **Zustand** - Client state management
- **Mock Service Worker (MSW)** - API mocking

### Additional Dependencies
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library
- **clsx & tailwind-merge** - Class name utilities

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm

### Setup
```bash
# Clone the repository
git clone <your-repo-url>
cd reactflow-canvas

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173/`

## 🏗️ Project Structure

```
reactflow-canvas/
├── public/
│   └── mockServiceWorker.js     # MSW service worker
├── src/
│   ├── components/
│   │   ├── canvas/
│   │   │   └── FlowCanvas.tsx   # Main ReactFlow canvas
│   │   ├── layout/
│   │   │   ├── TopBar.tsx       # Header component
│   │   │   ├── LeftRail.tsx     # App selector sidebar
│   │   │   └── RightPanel.tsx   # Node inspector
│   │   └── nodes/
│   │       ├── ServiceNode.tsx  # Service node component
│   │       ├── TriggerNode.tsx  # Trigger node component
│   │       ├── RouterNode.tsx   # Router node component
│   │       └── index.ts         # Node type exports
│   ├── hooks/
│   │   ├── useApps.ts           # Fetch app list
│   │   └── useGraphData.ts      # Fetch graph data
│   ├── mocks/
│   │   ├── browser.ts           # MSW browser setup
│   │   └── handlers.ts          # API mock handlers
│   ├── store/
│   │   └── useAppStore.ts       # Zustand global state
│   ├── types/
│   │   └── index.ts             # TypeScript types
│   ├── lib/
│   │   └── utils.ts             # Utility functions
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # App entry point
│   └── index.css                # Global styles
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── package.json
├── README.md                     # This file
└── reasoning.md                  # Technical decisions

## 📖 Usage

### Selecting an Application
1. Click on any application in the left sidebar (Production API, Staging Workflow, Data Pipeline)
2. The canvas will load the corresponding workflow graph

### Interacting with Nodes
- **Drag**: Click and drag any node to reposition it
- **Select**: Click on a node to select and view details in the right panel
- **Multi-Select**: Hold Shift/Ctrl and click multiple nodes, or drag a selection box
- **Delete**: Select node(s) and press Backspace or Delete

### Node Inspector
- **Details Tab**: View node type, ID, status, and adjust concurrency (1-10)
  - Use the slider or input field - both stay in sync
  - Changes are logged to the browser console
- **Settings Tab**: Placeholder for additional settings

### Canvas Controls
- **Zoom**: Use + and - buttons or mouse wheel
- **Pan**: Click and drag the background
- **Fit View**: Double-click the background
- **MiniMap**: Overview of the entire graph

## 🎯 Features Implemented

### ✅ Layout & Responsiveness
- [x] Three-panel layout (TopBar, LeftRail, Canvas, RightPanel)
- [x] Dotted background for canvas
- [x] Responsive design with mobile drawer
- [x] Top bar with branding

### ✅ ReactFlow Canvas
- [x] 3 custom node types with distinct styling
- [x] Draggable nodes
- [x] Single and multi-selection
- [x] Delete with keyboard
- [x] Zoom and pan controls
- [x] Status indicators (colored pills)
- [x] MiniMap for navigation

### ✅ Node Inspector
- [x] Tabbed interface (Details, Settings)
- [x] Display node type, ID, status
- [x] Concurrency slider (1-10)
- [x] Concurrency input field
- [x] Two-way sync between slider and input
- [x] Console logging on value change
- [x] Mobile drawer functionality

### ✅ Data Fetching & State
- [x] MSW mock APIs for /api/apps and /api/apps/:appId/graph
- [x] TanStack Query for data fetching
- [x] Loading states
- [x] Error states
- [x] Zustand for global UI state
- [x] ReactFlow hooks for node/edge state

### ✅ TypeScript & Quality
- [x] Strict TypeScript mode
- [x] Type-safe components and hooks
- [x] ESLint configuration
- [x] Clean code structure

## 🧪 Testing

### Manual Testing Checklist
All features have been manually tested:
- ✅ Page loads without errors
- ✅ App selection from left rail
- ✅ Nodes render correctly
- ✅ Drag nodes to new positions
- ✅ Single node selection
- ✅ Multi-node selection (Ctrl+click and box select)
- ✅ Delete nodes with keyboard
- ✅ Zoom in/out controls
- ✅ Pan canvas by dragging
- ✅ Node inspector shows correct details
- ✅ Slider and input stay synchronized
- ✅ Switch between different apps
- ✅ Tab switching in inspector
- ✅ Responsive drawer on mobile

## 📝 Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🤝 Contributing

This project was created as part of a technical assessment. For questions or feedback, please refer to the reasoning.md file for technical decisions and trade-offs.

## 📄 License

This project is created for assessment purposes.

## 🙏 Acknowledgments

- ReactFlow team for the excellent library
- shadcn for the beautiful UI components
- MSW team for seamless API mocking
