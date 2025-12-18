import { Workflow } from 'lucide-react';

const TopBar = () => {
    return (
        <div className="h-14 bg-white border-b border-gray-200 px-6 flex items-center shadow-sm">
            <div className="flex items-center gap-3">
                <Workflow className="w-6 h-6 text-blue-600" />
                <h1 className="text-xl font-semibold text-gray-800">ReactFlow Canvas</h1>
            </div>
        </div>
    );
};

export default TopBar;
