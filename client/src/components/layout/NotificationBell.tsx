import { useState, useEffect } from 'react';
import { Bell, CheckCircle2, AlertTriangle, CreditCard, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/hooks';
import { io, Socket } from 'socket.io-client';
import { toast } from 'sonner';

interface Notification {
  _id: string;
  type: 'system' | 'billing' | 'alert' | 'success';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export function NotificationBell() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (!user?._id) return;

    // Connect to Socket.IO backend
    const newSocket = io(import.meta.env.VITE_API_URL?.replace('/api/v1', '') || 'http://localhost:5000', {
      withCredentials: true,
    });
    
    setSocket(newSocket);

    newSocket.on('connect', () => {
      newSocket.emit('join_user_room', user._id);
    });

    newSocket.on('new_notification', (notification: Notification) => {
      setNotifications(prev => [notification, ...prev]);
      setUnreadCount(prev => prev + 1);
      
      // Trigger Toast
      toast(notification.title, {
        description: notification.message,
        icon: getIcon(notification.type),
      });
    });

    return () => {
      newSocket.disconnect();
    };
  }, [user]);

  const markAllAsRead = () => {
    setUnreadCount(0);
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    // In a real app, send API call to mark as read in DB
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle2 className="size-4 text-emerald-400" />;
      case 'billing': return <CreditCard className="size-4 text-indigo-400" />;
      case 'alert': return <AlertTriangle className="size-4 text-red-400" />;
      default: return <Info className="size-4 text-blue-400" />;
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="relative mr-2" />}>
        <Bell className="size-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0 overflow-hidden">
        <div className="flex items-center justify-between p-4 bg-muted/30 border-b border-border/50">
          <h3 className="font-semibold text-sm">Notifications</h3>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-indigo-400 hover:text-indigo-300" onClick={markAllAsRead}>
              Mark all as read
            </Button>
          )}
        </div>
        
        <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground text-sm flex flex-col items-center justify-center">
              <Bell className="size-8 mb-2 opacity-20" />
              <p>You're all caught up!</p>
            </div>
          ) : (
            <div className="flex flex-col">
              {notifications.map((notif) => (
                <div key={notif._id} className={`p-4 flex gap-3 items-start transition-colors hover:bg-muted/30 ${!notif.read ? 'bg-indigo-500/5' : ''}`}>
                  <div className="shrink-0 mt-0.5">
                    {getIcon(notif.type)}
                  </div>
                  <div className="space-y-1">
                    <p className={`text-sm ${!notif.read ? 'font-medium text-foreground' : 'text-foreground/80'}`}>{notif.title}</p>
                    <p className="text-xs text-muted-foreground">{notif.message}</p>
                    <p className="text-[10px] text-muted-foreground/60">{new Date(notif.createdAt).toLocaleTimeString()}</p>
                  </div>
                  {!notif.read && (
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full ml-auto shrink-0 mt-1" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
