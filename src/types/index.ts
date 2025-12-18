export interface App {
    id: string;
    name: string;
}

export interface NodeData {
    label: string;
    status: 'running' | 'stopped' | 'error';
    concurrency: number;
    type: 'service' | 'trigger' | 'router';
}

export interface GraphNode {
    id: string;
    type: string;
    data: NodeData;
    position: { x: number; y: number };
}

export interface GraphEdge {
    id: string;
    source: string;
    target: string;
}

export interface GraphData {
    nodes: GraphNode[];
    edges: GraphEdge[];
}
