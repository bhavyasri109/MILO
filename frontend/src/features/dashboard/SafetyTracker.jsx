import { useState } from 'react';
import { MapPin, Shield, ShieldAlert, Bell } from 'lucide-react';

export default function SafetyTracker() {
    const [isGeofenceActive, setIsGeofenceActive] = useState(true);
    const [alerts, setAlerts] = useState([
        { id: 1, type: 'info', message: 'Arrived at School', time: '8:30 AM' },
        { id: 2, type: 'warning', message: 'Left Home Zone', time: '8:15 AM' },
    ]);

    return (
        <div className="bg-card border rounded-xl p-6 shadow-sm h-full">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Shield className="w-6 h-6 text-primary" />
                    Safety & Location
                </h2>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{isGeofenceActive ? 'Active' : 'Inactive'}</span>
                    <button
                        onClick={() => setIsGeofenceActive(!isGeofenceActive)}
                        className={`w-12 h-6 rounded-full transition-colors flex items-center px-1 ${isGeofenceActive ? 'bg-green-500 justify-end' : 'bg-gray-300 justify-start'
                            }`}
                    >
                        <span className="w-4 h-4 bg-white rounded-full shadow-sm" />
                    </button>
                </div>
            </div>

            <div className="bg-muted/30 rounded-xl h-48 mb-6 flex items-center justify-center border-2 border-dashed border-muted relative overflow-hidden">
                {/* Mock Map */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="z-10 flex flex-col items-center text-muted-foreground">
                    <MapPin className="w-8 h-8 mb-2 animate-bounce text-red-500" />
                    <span>Live Location: School</span>
                </div>
            </div>

            <div>
                <h3 className="font-medium mb-3 flex items-center gap-2">
                    <Bell className="w-4 h-4" />
                    Recent Alerts
                </h3>
                <div className="space-y-3">
                    {alerts.map(alert => (
                        <div key={alert.id} className="flex items-start gap-3 text-sm p-3 rounded-lg bg-background border">
                            {alert.type === 'warning' ? (
                                <ShieldAlert className="w-5 h-5 text-yellow-500 shrink-0" />
                            ) : (
                                <Shield className="w-5 h-5 text-blue-500 shrink-0" />
                            )}
                            <div>
                                <p className="font-medium">{alert.message}</p>
                                <p className="text-muted-foreground text-xs">{alert.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
