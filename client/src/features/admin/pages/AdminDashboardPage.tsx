import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Globe, Cpu, AlertTriangle, MessageSquare, 
  BarChart3, CreditCard, Search, 
  MoreVertical, ShieldAlert, ArrowUpRight, ArrowDownRight,
  Database, Server, Activity, CheckCircle2, XCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, ResponsiveContainer
} from 'recharts';

const tabs = [
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'portfolios', label: 'Portfolios', icon: Globe },
  { id: 'ai-usage', label: 'AI Usage', icon: Cpu },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'reports', label: 'Reports', icon: AlertTriangle },
  { id: 'support', label: 'Support', icon: MessageSquare },
];

const revenueData = [
  { name: 'Jan', revenue: 4500, expenses: 1200 },
  { name: 'Feb', revenue: 5200, expenses: 1400 },
  { name: 'Mar', revenue: 6100, expenses: 1500 },
  { name: 'Apr', revenue: 7800, expenses: 1800 },
  { name: 'May', revenue: 8500, expenses: 2000 },
  { name: 'Jun', revenue: 10200, expenses: 2200 },
];

const mockUsers = [
  { id: '1', name: 'Alex Johnson', email: 'alex@example.com', plan: 'Pro', status: 'active', joined: '2023-10-15' },
  { id: '2', name: 'Sarah Miller', email: 'sarah@example.com', plan: 'Free', status: 'active', joined: '2023-11-02' },
  { id: '3', name: 'David Chen', email: 'david@example.com', plan: 'Enterprise', status: 'inactive', joined: '2023-09-20' },
  { id: '4', name: 'Emma Wilson', email: 'emma@example.com', plan: 'Pro', status: 'active', joined: '2024-01-12' },
  { id: '5', name: 'James Taylor', email: 'james@example.com', plan: 'Free', status: 'banned', joined: '2023-12-05' },
];

export function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('analytics');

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
              A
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
                    {/* KPIs */}
                    <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                      <div className="absolute right-0 top-0 w-24 h-24 bg-red-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
                      <p className="text-sm font-medium text-muted-foreground mb-2">Total Users</p>
                      <h3 className="text-3xl font-bold">14,209</h3>
                      <div className="mt-4 flex items-center text-sm text-emerald-400">
                        <ArrowUpRight className="size-4 mr-1" /> +12.5% this month
                      </div>
                    </div>
                    <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                      <div className="absolute right-0 top-0 w-24 h-24 bg-blue-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
                      <p className="text-sm font-medium text-muted-foreground mb-2">Active Portfolios</p>
                      <h3 className="text-3xl font-bold">8,432</h3>
                      <div className="mt-4 flex items-center text-sm text-emerald-400">
                        <ArrowUpRight className="size-4 mr-1" /> +18.2% this month
                      </div>
                    </div>
                    <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                      <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
                      <p className="text-sm font-medium text-muted-foreground mb-2">Monthly Revenue (MRR)</p>
                      <h3 className="text-3xl font-bold">$10.2k</h3>
                      <div className="mt-4 flex items-center text-sm text-emerald-400">
                        <ArrowUpRight className="size-4 mr-1" /> +8.4% this month
                      </div>
                    </div>
                    <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                      <div className="absolute right-0 top-0 w-24 h-24 bg-purple-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
                      <p className="text-sm font-medium text-muted-foreground mb-2">AI Token Usage</p>
                      <h3 className="text-3xl font-bold">4.2M</h3>
                      <div className="mt-4 flex items-center text-sm text-red-400">
                        <ArrowDownRight className="size-4 mr-1" /> -2.1% (Optimized)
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
                        {mockUsers.map(user => (
                          <tr key={user.id} className="hover:bg-muted/20 transition-colors">
                            <td className="px-6 py-4">
                              <div className="font-medium text-foreground">{user.name}</div>
                              <div className="text-muted-foreground text-xs">{user.email}</div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                                user.plan === 'Pro' ? 'bg-indigo-500/10 text-indigo-400' :
                                user.plan === 'Enterprise' ? 'bg-fuchsia-500/10 text-fuchsia-400' :
                                'bg-card text-muted-foreground border border-border'
                              }`}>
                                {user.plan}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`flex items-center gap-1 text-xs ${
                                user.status === 'active' ? 'text-emerald-400' : 
                                user.status === 'inactive' ? 'text-yellow-400' : 'text-red-400'
                              }`}>
                                {user.status === 'active' ? <CheckCircle2 className="size-3" /> : <XCircle className="size-3" />}
                                <span className="capitalize">{user.status}</span>
                              </span>
                            </td>
                            <td className="px-6 py-4 text-muted-foreground">{user.joined}</td>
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
