import { useEffect, useState } from 'react';
import Card, { CardContent, CardHeader } from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState([
    { label: 'Total Users', value: '1,234', change: '+12%' },
    { label: 'Active Sessions', value: '56', change: '+5%' },
    { label: 'System Health', value: '98%', change: 'Stable' },
  ]);

  // Mock fetching data
  useEffect(() => {
    // In a real app, this would be an API call
    console.log("Dashboard mounted, fetching stats...");
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">Overview of the system status and key metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
            <Card key={index}>
                <CardContent>
                    <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                    <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-slate-900">{stat.value}</span>
                        <span className="text-sm font-medium text-green-600">{stat.change}</span>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
            <CardHeader><h3 className="font-semibold">Recent Activity</h3></CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-4 py-2 border-b border-slate-100 last:border-0">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">{i}</div>
                            <div>
                                <p className="text-sm font-medium text-slate-900">New user registration</p>
                                <p className="text-xs text-slate-500">2 minutes ago</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader><h3 className="font-semibold">System Status</h3></CardHeader>
            <CardContent>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">API Latency</span>
                        <span className="text-sm font-medium text-green-600">24ms</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Database Load</span>
                        <span className="text-sm font-medium text-blue-600">12%</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Memory Usage</span>
                        <span className="text-sm font-medium text-orange-600">45%</span>
                    </div>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
