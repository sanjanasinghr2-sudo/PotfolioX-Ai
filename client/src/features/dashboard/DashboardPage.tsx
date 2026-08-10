import { useAuth } from '@/hooks';
import { APP_NAME } from '@/constants';
import {
  Users,
  Clock,
  Download,
  Briefcase,
  MousePointerClick,
  MapPin,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from 'recharts';

const trafficData = [
  { name: 'Mon', visitors: 120, clicks: 240 },
  { name: 'Tue', visitors: 150, clicks: 300 },
  { name: 'Wed', visitors: 300, clicks: 500 },
  { name: 'Thu', visitors: 250, clicks: 420 },
  { name: 'Fri', visitors: 400, clicks: 800 },
  { name: 'Sat', visitors: 450, clicks: 920 },
  { name: 'Sun', visitors: 500, clicks: 1100 },
];

const projectViewsData = [
  { name: 'E-Commerce', views: 840 },
  { name: 'AI Chatbot', views: 620 },
  { name: 'SaaS Dashboard', views: 450 },
  { name: 'Mobile App', views: 300 },
];

const countryData = [
  { name: 'United States', value: 45 },
  { name: 'United Kingdom', value: 20 },
  { name: 'India', value: 15 },
  { name: 'Germany', value: 10 },
  { name: 'Others', value: 10 },
];

const COLORS = ['#6366f1', '#06b6d4', '#10b981', '#f43f5e', '#8b5cf6'];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } }
};

export function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8 pb-10">
      {/* Welcome Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, <span className="text-gradient">{user?.name?.split(' ')[0] || 'User'}</span> 👋
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your {APP_NAME} account today.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {/* Total Visitors */}
        <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-blue-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Total Visitors</p>
              <p className="text-3xl font-bold">2,170</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Users className="size-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-emerald-400">
            <TrendingUp className="size-4 mr-1" />
            <span>+14% from last week</span>
          </div>
        </motion.div>

        {/* Downloads */}
        <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Resume Downloads</p>
              <p className="text-3xl font-bold">342</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Download className="size-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-emerald-400">
            <TrendingUp className="size-4 mr-1" />
            <span>+5% from last week</span>
          </div>
        </motion.div>

        {/* Recruiters */}
        <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-purple-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Recruiter Views</p>
              <p className="text-3xl font-bold">89</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
              <Briefcase className="size-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-emerald-400">
            <TrendingUp className="size-4 mr-1" />
            <span>+12 new this week</span>
          </div>
        </motion.div>

        {/* Time on Site */}
        <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-orange-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Avg. Time on Site</p>
              <p className="text-3xl font-bold">3m 42s</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
              <Clock className="size-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-emerald-400">
            <TrendingUp className="size-4 mr-1" />
            <span>+30s from last week</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic & Clicks Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2"><MousePointerClick className="size-5 text-indigo-400" /> Visitors vs Clicks</h2>
              <p className="text-sm text-muted-foreground">Traffic and interaction trends</p>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 15, 35, 0.9)', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px', backdropFilter: 'blur(8px)' }} 
                />
                <Area type="monotone" dataKey="clicks" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorClicks)" />
                <Area type="monotone" dataKey="visitors" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorVisitors)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Project Views Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2"><BarChart3 className="size-5 text-emerald-400" /> Project Views</h2>
              <p className="text-sm text-muted-foreground">Most popular portfolio items</p>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectViewsData} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="#e2e8f0" fontSize={12} tickLine={false} axisLine={false} width={100} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 15, 35, 0.9)', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar dataKey="views" fill="#10b981" radius={[0, 4, 4, 0]}>
                  {projectViewsData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Geo Distribution */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="glass-card rounded-2xl p-6 lg:col-span-1"
        >
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="size-5 text-rose-400" />
            <h2 className="text-xl font-bold">Top Countries</h2>
          </div>
          
          <div className="h-[250px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={countryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {countryData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 15, 35, 0.9)', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {countryData.map((country, idx) => (
              <div key={country.name} className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="text-muted-foreground truncate">{country.name}</span>
                <span className="font-medium ml-auto">{country.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Detailed Stats List */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="glass-card rounded-2xl p-6 lg:col-span-2"
        >
          <h2 className="text-xl font-bold mb-6">Engagement Breakdown</h2>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-card/40 border border-border/40 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg"><MousePointerClick className="size-5" /></div>
                <div>
                  <p className="font-semibold text-foreground">Highest Click-Through Rate</p>
                  <p className="text-sm text-muted-foreground">Resume Download Button</p>
                </div>
              </div>
              <p className="font-bold text-xl">24.5%</p>
            </div>
            
            <div className="p-4 rounded-xl bg-card/40 border border-border/40 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-500/10 text-purple-400 rounded-lg"><Users className="size-5" /></div>
                <div>
                  <p className="font-semibold text-foreground">Return Visitor Rate</p>
                  <p className="text-sm text-muted-foreground">Users who came back {'>'}1 time</p>
                </div>
              </div>
              <p className="font-bold text-xl">18.2%</p>
            </div>

            <div className="p-4 rounded-xl bg-card/40 border border-border/40 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-orange-500/10 text-orange-400 rounded-lg"><Clock className="size-5" /></div>
                <div>
                  <p className="font-semibold text-foreground">Peak Traffic Hour</p>
                  <p className="text-sm text-muted-foreground">Usually on Tuesdays</p>
                </div>
              </div>
              <p className="font-bold text-xl">10:00 AM</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
