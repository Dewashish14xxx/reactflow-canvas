import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactFlowProvider } from '@xyflow/react';
import TopBar from './components/layout/TopBar';
import LeftRail from './components/layout/LeftRail';
import RightPanel from './components/layout/RightPanel';
import FlowCanvas from './components/canvas/FlowCanvas';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactFlowProvider>
        <div className="flex flex-col h-screen w-screen overflow-hidden">
          {/* Top Bar */}
          <TopBar />

          {/* Main Content Area */}
          <div className="flex flex-1 overflow-hidden">
            {/* Left Rail */}
            <LeftRail />

            {/* Canvas */}
            <FlowCanvas />

            {/* Right Panel / Inspector */}
            <RightPanel />
          </div>
        </div>
      </ReactFlowProvider>
    </QueryClientProvider>
  );
}

export default App;
