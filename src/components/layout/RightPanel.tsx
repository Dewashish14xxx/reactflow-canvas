import { useEffect, useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { X, Settings as SettingsIcon } from 'lucide-react';
import { useNodes } from '@xyflow/react';
import type { NodeData } from '../../types';

const RightPanel = () => {
    const { selectedNodeIds, activeInspectorTab, setActiveInspectorTab, isMobileDrawerOpen, toggleMobileDrawer } = useAppStore();
    const nodes = useNodes<NodeData>();
    const [concurrency, setConcurrency] = useState(5);

    // Get selected node
    const selectedNode = selectedNodeIds.length === 1 ? nodes.find(n => n.id === selectedNodeIds[0]) : null;

    // Update concurrency when node selection changes
    useEffect(() => {
        if (selectedNode?.data.concurrency !== undefined) {
            setConcurrency(selectedNode.data.concurrency);
        }
    }, [selectedNode]);

    // Update node data when concurrency changes
    const handleConcurrencyChange = (value: number) => {
        const newValue = Math.max(1, Math.min(10, value));
        setConcurrency(newValue);

        if (selectedNode) {
            const updateNodeData = (window as unknown as { updateNodeData?: (id: string, data: Partial<NodeData>) => void }).updateNodeData;
            if (updateNodeData) {
                updateNodeData(selectedNode.id, { concurrency: newValue });
                console.log(`Node ${selectedNode.id} concurrency updated to ${newValue}`);
            }
        }
    };

    const statusColors = {
        running: 'bg-green-500',
        stopped: 'bg-gray-500',
        error: 'bg-red-500',
    };

    const panelContent = (
        <div className="flex flex-col h-full bg-white">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-800">Node Inspector</h2>
                <button
                    onClick={toggleMobileDrawer}
                    className="lg:hidden p-1 hover:bg-gray-100 rounded"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {!selectedNode ? (
                <div className="flex-1 flex items-center justify-center p-6 text-center">
                    <p className="text-gray-500">Select a node to view its details</p>
                </div>
            ) : (
                <>
                    {/* Tabs */}
                    <div className="flex border-b border-gray-200">
                        <button
                            onClick={() => setActiveInspectorTab('details')}
                            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${activeInspectorTab === 'details'
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-gray-600 hover:text-gray-800'
                                }`}
                        >
                            Details
                        </button>
                        <button
                            onClick={() => setActiveInspectorTab('settings')}
                            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${activeInspectorTab === 'settings'
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-gray-600 hover:text-gray-800'
                                }`}
                        >
                            Settings
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-4 overflow-y-auto">
                        {activeInspectorTab === 'details' ? (
                            <div className="space-y-4">
                                {/* Node Type */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                                    <div className="px-3 py-2 bg-gray-50 rounded border border-gray-200 text-sm capitalize">
                                        {selectedNode.data.type}
                                    </div>
                                </div>

                                {/* Node ID */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">ID</label>
                                    <div className="px-3 py-2 bg-gray-50 rounded border border-gray-200 text-sm font-mono">
                                        {selectedNode.id}
                                    </div>
                                </div>

                                {/* Status */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium text-white ${statusColors[selectedNode.data.status]}`}>
                                        {selectedNode.data.status}
                                    </span>
                                </div>

                                {/* Concurrency Control */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Concurrency: {concurrency}
                                    </label>

                                    {/* Slider */}
                                    <input
                                        type="range"
                                        min="1"
                                        max="10"
                                        value={concurrency}
                                        onChange={(e) => handleConcurrencyChange(parseInt(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                    />

                                    {/* Input Field */}
                                    <div className="mt-3">
                                        <input
                                            type="number"
                                            min="1"
                                            max="10"
                                            value={concurrency}
                                            onChange={(e) => handleConcurrencyChange(parseInt(e.target.value) || 1)}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center text-gray-500 py-8">
                                <SettingsIcon className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                                <p>Settings panel placeholder</p>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );

    return (
        <>
            {/* Desktop - Fixed Panel */}
            <div className="hidden lg:block w-80 border-l border-gray-200">
                {panelContent}
            </div>

            {/* Mobile - Drawer */}
            {isMobileDrawerOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
                        onClick={toggleMobileDrawer}
                    />

                    {/* Drawer */}
                    <div className="lg:hidden fixed right-0 top-0 bottom-0 w-80 z-50 shadow-xl">
                        {panelContent}
                    </div>
                </>
            )}

            {/* Mobile - Toggle Button (when drawer is closed) */}
            {!isMobileDrawerOpen && (
                <button
                    onClick={toggleMobileDrawer}
                    className="lg:hidden fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-30"
                >
                    <SettingsIcon className="w-6 h-6" />
                </button>
            )}
        </>
    );
};

export default RightPanel;
