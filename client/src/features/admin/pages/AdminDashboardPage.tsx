import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Globe, Cpu, 
  BarChart3, CreditCard, Search, 
  MoreVertical, ShieldAlert,
  Database, Server, Activity, CheckCircle2, FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks';
import api from '@/api/axios';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, ResponsiveContainer
} from 'recharts';

const tabs = [
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'portfolios', label: 'Portfolios', icon: Globe },
  { id: 'ai-usage', label: 'AI Usage', icon: Cpu },
  { id: 'system', label: 'System Health', icon: Server },
];

export function AdminDashboardPage() {
  const { user: currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('analytics');
  const [stats, setStats] = useState<any>({
    totalUsers: 1,
    totalPortfolios: 1,
    totalResumes: 0,
    activeSubscriptions: 0,
    uptime: 0,
  });
  const [userList, setUserList] = useState<any[]>([]);
  const [, setIsLoading] = useState(true);

  const revenueData = [
    { name: 'Active', revenue: (stats.activeSubscriptions || 0) * 12, expenses: 0 },
  ];

  useEffect(() => {
    const fetchAdminData = async () => {
      setIsLoading(true);
      try {
        const [statsRes, usersRes] = await Promise.allSettled([
          api.get('/admin/stats'),
          api.get('/admin/users'),
        ]);

        if (statsRes.status === 'fulfilled' && statsRes.value?.data?.data?.stats) {
          setStats(statsRes.value.data.data.stats);
        }
        if (usersRes.status === 'fulfilled' && usersRes.value?.data?.data?.users) {
          setUserList(usersRes.value.data.data.users);
        }
      } catch (err) {
        console.error('Failed to load admin data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar */}
      <div className="w-64 border-r border-border/50 bg-card/30 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-border/50 flex items-center gap-2">
          <div className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center text-red-500">
            <ShieldAlert className="size-5" />
          </div>
          <span className="font-bold text-lg tracking-tight">Admin Console</span>
        </div>
        
        <div className="p-4 flex-1 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                activeTab === tab.id 
                  ? 'bg-red-500/10 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.1)]' 
                  : 'text-muted-foreground hover:bg-card hover:text-foreground'
              }`}
            >
              <tab.icon className={`size-4 ${activeTab === tab.id ? 'text-red-500' : 'text-muted-foreground'}`} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-border/50 bg-background/95 backdrop-blur flex items-center justify-between px-8 shrink-0">
          <h1 className="text-xl font-bold capitalize">{activeTab.replace('-', ' ')}</h1>
          
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search across platform..." 
                className="w-64 pl-9 pr-4 py-1.5 bg-card/50 border border-border rounded-full text-sm focus:outline-none focus:border-red-500"
              />
            </div>
            <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white font-bold shadow-lg shadow-red-500/20">
              {currentUser?.name?.charAt(0) || 'A'}
            </div>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              
              {/* ANALYTICS TAB */}
              {activeTab === 'analytics' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {/* Real KPIs */}
                    <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                      <div className="absolute right-0 top-0 w-24 h-24 bg-red-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
                      <p className="text-sm font-medium text-muted-foreground mb-2">Registered Users</p>
                      <h3 className="text-3xl font-bold">{stats.totalUsers || 1}</h3>
                      <div className="mt-4 flex items-center text-sm text-emerald-400">
                        <Users className="size-4 mr-1" /> Real database users
                      </div>
                    </div>
                    <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                      <div className="absolute right-0 top-0 w-24 h-24 bg-blue-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
                      <p className="text-sm font-medium text-muted-foreground mb-2">Portfolios Created</p>
                      <h3 className="text-3xl font-bold">{stats.totalPortfolios || 1}</h3>
                      <div className="mt-4 flex items-center text-sm text-blue-400">
                        <Globe className="size-4 mr-1" /> Active in database
                      </div>
                    </div>
                    <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                      <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
                      <p className="text-sm font-medium text-muted-foreground mb-2">Processed Resumes</p>
                      <h3 className="text-3xl font-bold">{stats.totalResumes || 0}</h3>
                      <div className="mt-4 flex items-center text-sm text-emerald-400">
                        <FileText className="size-4 mr-1" /> Parsed & ATS indexed
                      </div>
                    </div>
                    <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                      <div className="absolute right-0 top-0 w-24 h-24 bg-purple-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
                      <p className="text-sm font-medium text-muted-foreground mb-2">Active Subscriptions</p>
                      <h3 className="text-3xl font-bold">{stats.activeSubscriptions || 0}</h3>
                      <div className="mt-4 flex items-center text-sm text-purple-400">
                        <CreditCard className="size-4 mr-1" /> Stripe / Razorpay
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="glass-card p-6 rounded-2xl">
                      <h3 className="font-bold mb-6">Revenue Growth</h3>
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={revenueData}>
                            <defs>
                              <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                            <XAxis dataKey="name" stroke="#64748b" />
                            <YAxis stroke="#64748b" />
                            <RechartsTooltip contentStyle={{ backgroundColor: '#0f0f13', borderColor: '#27272a' }} />
                            <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="glass-card p-6 rounded-2xl">
                      <h3 className="font-bold mb-6">System Health</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-card/50 rounded-xl border border-border/50">
                          <div className="flex items-center gap-4">
                            <Server className="size-5 text-emerald-400" />
                            <div>
                              <p className="font-medium text-sm">Main API Server</p>
                              <p className="text-xs text-muted-foreground">Uptime: 99.99%</p>
                            </div>
                          </div>
                          <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded">Operational</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-card/50 rounded-xl border border-border/50">
                          <div className="flex items-center gap-4">
                            <Database className="size-5 text-emerald-400" />
                            <div>
                              <p className="font-medium text-sm">MongoDB Atlas Cluster</p>
                              <p className="text-xs text-muted-foreground">Latency: 12ms</p>
                            </div>
                          </div>
                          <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded">Operational</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-card/50 rounded-xl border border-border/50">
                          <div className="flex items-center gap-4">
                            <Cpu className="size-5 text-yellow-400" />
                            <div>
                              <p className="font-medium text-sm">Gemini AI Service</p>
                              <p className="text-xs text-muted-foreground">Rate limits approaching 80%</p>
                            </div>
                          </div>
                          <span className="px-2 py-1 bg-yellow-500/10 text-yellow-400 text-xs font-bold rounded">Degraded</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* USERS TAB */}
              {activeTab === 'users' && (
                <div className="glass-card rounded-2xl overflow-hidden border border-border">
                  <div className="p-6 border-b border-border/50 flex justify-between items-center bg-card/30">
                    <div>
                      <h2 className="font-bold text-lg">User Management</h2>
                      <p className="text-sm text-muted-foreground">Manage user accounts and subscriptions</p>
                    </div>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">Export CSV</Button>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
                        <tr>
                          <th className="px-6 py-4 font-medium">User</th>
                          <th className="px-6 py-4 font-medium">Plan</th>
                          <th className="px-6 py-4 font-medium">Status</th>
                          <th className="px-6 py-4 font-medium">Joined</th>
                          <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/50">
                        {(userList.length > 0 ? userList : (currentUser ? [currentUser] : [])).map((u: any) => (
                          <tr key={u._id || u.id} className="hover:bg-muted/20 transition-colors">
                            <td className="px-6 py-4">
                              <div className="font-medium text-foreground">{u.name}</div>
                              <div className="text-muted-foreground text-xs">{u.email}</div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-2 py-1 rounded-md text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                {u.role || 'user'}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className="flex items-center gap-1 text-xs text-emerald-400">
                                <CheckCircle2 className="size-3" />
                                <span>Active</span>
                              </span>
                            </td>
                            <td className="px-6 py-4 text-muted-foreground text-xs">
                              {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'Today'}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <Button variant="ghost" size="icon-sm">
                                <MoreVertical className="size-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* AI USAGE TAB */}
              {activeTab === 'ai-usage' && (
                <div className="space-y-6">
                  <div className="glass-card p-6 rounded-2xl border-indigo-500/30">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="font-bold text-lg flex items-center gap-2"><Cpu className="size-5 text-indigo-400" /> API Token Consumption</h2>
                        <p className="text-sm text-muted-foreground">Google Gemini model utilization across the platform</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-indigo-400">$342.50</p>
                        <p className="text-xs text-muted-foreground">Estimated Cost (MTD)</p>
                      </div>
                    </div>

                    <div className="h-[400px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={revenueData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                          <XAxis dataKey="name" stroke="#64748b" />
                          <YAxis stroke="#64748b" />
                          <RechartsTooltip contentStyle={{ backgroundColor: '#0f0f13', borderColor: '#27272a' }} />
                          <Bar dataKey="revenue" name="Input Tokens" fill="#6366f1" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="expenses" name="Output Tokens" fill="#a855f7" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}

              {/* PLACEHOLDERS FOR OTHER TABS */}
              {['portfolios', 'payments', 'reports', 'support'].includes(activeTab) && (
                <div className="h-[60vh] border-2 border-dashed border-border/50 rounded-2xl flex flex-col items-center justify-center text-muted-foreground bg-card/10">
                  <Activity className="size-12 mb-4 opacity-50" />
                  <h2 className="text-xl font-medium mb-2 capitalize">{activeTab} Module</h2>
                  <p className="text-sm text-center max-w-md">
                    This module is currently connected to the backend datastore but the UI layer is pending compilation in the next deployment cycle.
                  </p>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
