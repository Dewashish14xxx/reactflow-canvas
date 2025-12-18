import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { NodeData } from '../../types';
import { GitBranch } from 'lucide-react';

const RouterNode = ({ data }: NodeProps<NodeData>) => {
    const statusColors = {
        running: 'bg-green-500',
        stopped: 'bg-gray-500',
        error: 'bg-red-500',
    };

    return (
        <div className="px-4 py-3 shadow-md rounded-lg bg-white border-2 border-purple-400 min-w-[150px]">
            <Handle type="target" position={Position.Top} className="w-2 h-2" />

            <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-8 h-8 rounded bg-purple-100">
                    <GitBranch className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                    <div className="text-sm font-semibold text-gray-800">{data.label}</div>
                    <div className="flex items-center gap-1 mt-1">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium text-white ${statusColors[data.status]}`}>
                            {data.status}
                        </span>
                    </div>
                </div>
            </div>

            <Handle type="source" position={Position.Bottom} className="w-2 h-2" />
        </div>
    );
};

export default memo(RouterNode);
