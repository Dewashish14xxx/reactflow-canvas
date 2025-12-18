import { http, HttpResponse } from 'msw';
import type { App, GraphData } from '../types';

const mockApps: App[] = [
    { id: '1', name: 'Production API' },
    { id: '2', name: 'Staging Workflow' },
    { id: '3', name: 'Data Pipeline' },
];

const mockGraphData: Record<string, GraphData> = {
    '1': {
        nodes: [
            {
                id: '1',
                type: 'service',
                data: {
                    label: 'API Gateway',
                    status: 'running',
                    concurrency: 5,
                    type: 'service',
                },
                position: { x: 100, y: 100 },
            },
            {
                id: '2',
                type: 'trigger',
                data: {
                    label: 'HTTP Trigger',
                    status: 'running',
                    concurrency: 3,
                    type: 'trigger',
                },
                position: { x: 100, y: 250 },
            },
            {
                id: '3',
                type: 'router',
                data: {
                    label: 'Load Balancer',
                    status: 'running',
                    concurrency: 10,
                    type: 'router',
                },
                position: { x: 400, y: 175 },
            },
        ],
        edges: [
            { id: 'e1-3', source: '1', target: '3' },
            { id: 'e2-3', source: '2', target: '3' },
        ],
    },
    '2': {
        nodes: [
            {
                id: '4',
                type: 'service',
                data: {
                    label: 'Database Service',
                    status: 'stopped',
                    concurrency: 2,
                    type: 'service',
                },
                position: { x: 150, y: 150 },
            },
            {
                id: '5',
                type: 'trigger',
                data: {
                    label: 'Cron Trigger',
                    status: 'error',
                    concurrency: 1,
                    type: 'trigger',
                },
                position: { x: 400, y: 150 },
            },
        ],
        edges: [{ id: 'e4-5', source: '4', target: '5' }],
    },
    '3': {
        nodes: [
            {
                id: '6',
                type: 'router',
                data: {
                    label: 'Data Router',
                    status: 'running',
                    concurrency: 8,
                    type: 'router',
                },
                position: { x: 250, y: 100 },
            },
            {
                id: '7',
                type: 'service',
                data: {
                    label: 'ETL Service',
                    status: 'running',
                    concurrency: 4,
                    type: 'service',
                },
                position: { x: 250, y: 250 },
            },
            {
                id: '8',
                type: 'trigger',
                data: {
                    label: 'Event Trigger',
                    status: 'running',
                    concurrency: 6,
                    type: 'trigger',
                },
                position: { x: 500, y: 175 },
            },
        ],
        edges: [
            { id: 'e6-8', source: '6', target: '8' },
            { id: 'e7-8', source: '7', target: '8' },
        ],
    },
};

export const handlers = [
    http.get('/api/apps', () => {
        return HttpResponse.json(mockApps);
    }),

    http.get('/api/apps/:appId/graph', ({ params }) => {
        const { appId } = params;
        const graphData = mockGraphData[appId as string];

        if (!graphData) {
            return new HttpResponse(null, { status: 404 });
        }

        return HttpResponse.json(graphData);
    }),
];
