import { useCallback, useEffect, useState } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    type Node,
    type Edge,
    type OnSelectionChangeParams,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { nodeTypes } from '../nodes';
import { useGraphData } from '../../hooks/useGraphData';
import { useAppStore } from '../../store/useAppStore';
import { Loader2, AlertCircle } from 'lucide-react';
import type { NodeData } from '../../types';

const FlowCanvas = () => {
    const { selectedAppId, setSelectedNodes } = useAppStore();
    const { data: graphData, isLoading, error } = useGraphData(selectedAppId);
    const [nodes, setNodes, onNodesChange] = useNodesState<NodeData>([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [nodeDataMap, setNodeDataMap] = useState<Map<string, NodeData>>(new Map());

    // Load graph data
    useEffect(() => {
        if (graphData) {
            setNodes(graphData.nodes as Node<NodeData>[]);
            setEdges(graphData.edges as Edge[]);

            // Store node data for updates
            const dataMap = new Map<string, NodeData>();
            graphData.nodes.forEach(node => {
                dataMap.set(node.id, node.data);
            });
            setNodeDataMap(dataMap);
        }
    }, [graphData, setNodes, setEdges]);

    // Handle selection changes
    const onSelectionChange = useCallback(
        (params: OnSelectionChangeParams) => {
            const selectedNodeIds = params.nodes.map((node) => node.id);
            setSelectedNodes(selectedNodeIds);
        },
        [setSelectedNodes]
    );

    // Handle delete key
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Delete' || event.key === 'Backspace') {
                setNodes((nds) => nds.filter((node) => !node.selected));
                setEdges((eds) => eds.filter((edge) => !edge.selected));
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [setNodes, setEdges]);

    // Update node data (for concurrency changes)
    const updateNodeData = useCallback((nodeId: string, data: Partial<NodeData>) => {
        setNodes((nds) =>
            nds.map((node) =>
                node.id === nodeId
                    ? { ...node, data: { ...node.data, ...data } }
                    : node
            )
        );

        // Update local data map
        const currentData = nodeDataMap.get(nodeId);
        if (currentData) {
            const updatedData = { ...currentData, ...data };
            setNodeDataMap((prev) => new Map(prev).set(nodeId, updatedData));
        }
    }, [setNodes, nodeDataMap]);

    // Make updateNodeData available globally for the inspector
    useEffect(() => {
        (window as unknown as { updateNodeData?: typeof updateNodeData }).updateNodeData = updateNodeData;
    }, [updateNodeData]);

    if (!selectedAppId) {
        return (
            <div className="flex-1 flex items-center justify-center bg-gray-100 dotted-background">
                <div className="text-center">
                    <Workflow className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Select an application to view its workflow</p>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="flex-1 flex items-center justify-center bg-gray-100 dotted-background">
                <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex-1 flex items-center justify-center bg-gray-100 dotted-background">
                <div className="flex items-center gap-2 text-red-600">
                    <AlertCircle className="w-6 h-6" />
                    <span>Failed to load graph data</span>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 bg-gray-100 dotted-background">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onSelectionChange={onSelectionChange}
                nodeTypes={nodeTypes}
                fitView
                className="bg-transparent"
            >
                <Background />
                <Controls />
                <MiniMap />
            </ReactFlow>
        </div>
    );
};

// Import Workflow icon at top
import { Workflow } from 'lucide-react';

export default FlowCanvas;
