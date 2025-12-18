import { useApps } from '../../hooks/useApps';
import { useAppStore } from '../../store/useAppStore';
import { Loader2, AlertCircle } from 'lucide-react';

const LeftRail = () => {
    const { data: apps, isLoading, error } = useApps();
    const { selectedAppId, setSelectedApp } = useAppStore();

    if (isLoading) {
        return (
            <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
                <div className="flex items-center gap-2 text-red-600">
                    <AlertCircle className="w-5 h-5" />
                    <span className="text-sm">Failed to load apps</span>
                </div>
            </div>
        );
    }

    return (
        <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Applications</h2>
            <div className="space-y-2">
                {apps?.map((app) => (
                    <button
                        key={app.id}
                        onClick={() => setSelectedApp(app.id)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedAppId === app.id
                                ? 'bg-blue-500 text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        {app.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default LeftRail;
