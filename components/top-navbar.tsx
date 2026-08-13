"use client";

import { Bell, Search, Settings, User, LogOut, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export function TopNavbar() {
  const [mounted, setMounted] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const router = useRouter();
  const supabase = createClient();

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New project proposal submitted', time: '5 min ago', unread: true, type: 'info' },
    { id: 2, title: 'Budget allocation approved', time: '1 hour ago', unread: true, type: 'success' },
    { id: 3, title: 'Milestone completed', time: '2 hours ago', unread: false, type: 'success' },
    { id: 4, title: 'New bid submission received', time: '3 hours ago', unread: false, type: 'warning' },
  ]);

  const unreadCount = notifications?.filter(n => n?.unread)?.length;

  useEffect(() => {
    setMounted(true);
  }, []);

  const markAllAsRead = () => {
    setNotifications(notifications?.map(n => ({ ...n, unread: false })));
  };

  const handleLogout = async () => {
    await supabase?.auth?.signOut();
    router?.push('/auth/login');
  };

  if (!mounted) return null;

  return (
    <header
      className="sticky top-0 z-30 flex-shrink-0"
      style={{
        height: '70px',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e8ecf4',
        boxShadow: '0 2px 4px rgba(0,0,0,0.04)',
      }}
    >
      <div className="flex items-center justify-between h-full px-6">
        {/* Left: Search */}
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: '#74788d' }}
            />
            <input
              type="text"
              placeholder="Search..."
              value={searchValue}
              onChange={e => setSearchValue(e?.target?.value)}
              className="nz-search-input"
              style={{ width: 220 }}
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1">

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowAccountMenu(false); }}
              className="relative flex items-center justify-center rounded transition-colors"
              style={{
                width: 40, height: 40,
                color: '#74788d',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span
                  className="absolute top-1 right-1 flex items-center justify-center text-white font-bold"
                  style={{
                    width: 16, height: 16,
                    borderRadius: '50%',
                    backgroundColor: '#ff3d60',
                    fontSize: 10,
                  }}
                >
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div
                className="absolute right-0 mt-1 overflow-hidden"
                style={{
                  width: 320,
                  backgroundColor: '#ffffff',
                  borderRadius: 4,
                  boxShadow: '0 2px 20px rgba(0,0,0,0.12)',
                  border: '1px solid #e8ecf4',
                  zIndex: 1000,
                }}
              >
                <div
                  className="flex items-center justify-between px-4 py-3"
                  style={{ borderBottom: '1px solid #e8ecf4' }}
                >
                  <h6 className="font-semibold m-0" style={{ fontSize: 14, color: '#343a40' }}>
                    Notifications
                  </h6>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllAsRead}
                      style={{ fontSize: 12, color: '#5664d2', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      Mark all as read
                    </button>
                  )}
                </div>
                <div style={{ maxHeight: 280, overflowY: 'auto' }}>
                  {notifications?.map(n => (
                    <div
                      key={n?.id}
                      className="flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors"
                      style={{
                        borderBottom: '1px solid #f1f5f7',
                        backgroundColor: n?.unread ? 'rgba(86,100,210,0.04)' : 'transparent',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = n?.unread ? 'rgba(86,100,210,0.04)' : 'transparent')}
                    >
                      <div
                        className="flex-shrink-0 flex items-center justify-center rounded-full mt-0.5"
                        style={{
                          width: 32, height: 32,
                          backgroundColor: n?.type === 'success' ? 'rgba(28,187,140,0.15)' :
                            n?.type === 'warning' ? 'rgba(252,185,44,0.15)' : 'rgba(86,100,210,0.15)',
                        }}
                      >
                        <Bell size={14} style={{
                          color: n?.type === 'success' ? '#1cbb8c' :
                            n?.type === 'warning' ? '#fcb92c' : '#5664d2'
                        }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="m-0 font-medium" style={{ fontSize: 13, color: '#343a40' }}>{n?.title}</p>
                        <p className="m-0" style={{ fontSize: 12, color: '#74788d', marginTop: 2 }}>{n?.time}</p>
                      </div>
                      {n?.unread && (
                        <div
                          className="flex-shrink-0 rounded-full mt-2"
                          style={{ width: 6, height: 6, backgroundColor: '#5664d2' }}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <Link
                  href="/dashboard/notifications"
                  onClick={() => setShowNotifications(false)}
                  className="flex items-center justify-center py-2.5 font-medium no-underline transition-colors"
                  style={{
                    fontSize: 13,
                    color: '#5664d2',
                    borderTop: '1px solid #e8ecf4',
                    backgroundColor: 'transparent',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  View all notifications
                </Link>
              </div>
            )}
          </div>

          {/* Settings icon */}
          <Link
            href="/dashboard/admin/settings"
            className="flex items-center justify-center rounded transition-colors no-underline"
            style={{
              width: 40, height: 40,
              color: '#74788d',
              backgroundColor: 'transparent',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            <Settings size={20} />
          </Link>

          {/* Divider */}
          <div style={{ width: 1, height: 24, backgroundColor: '#e8ecf4', margin: '0 4px' }} />

          {/* User Account */}
          <div className="relative">
            <button
              onClick={() => { setShowAccountMenu(!showAccountMenu); setShowNotifications(false); }}
              className="flex items-center gap-2 rounded px-2 py-1 transition-colors"
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <div
                className="flex items-center justify-center rounded-full"
                style={{
                  width: 36, height: 36,
                  backgroundColor: '#5664d2',
                  color: '#ffffff',
                  fontSize: 14,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                <User size={16} />
              </div>
              <div className="hidden md:block text-left">
                <p className="m-0 font-semibold" style={{ fontSize: 13, color: '#343a40', lineHeight: 1.3 }}>Admin</p>
                <p className="m-0" style={{ fontSize: 11, color: '#74788d', lineHeight: 1.3 }}>System Admin</p>
              </div>
              <ChevronDown size={14} style={{ color: '#74788d' }} />
            </button>

            {/* Account Dropdown */}
            {showAccountMenu && (
              <div
                className="absolute right-0 mt-1 overflow-hidden"
                style={{
                  width: 200,
                  backgroundColor: '#ffffff',
                  borderRadius: 4,
                  boxShadow: '0 2px 20px rgba(0,0,0,0.12)',
                  border: '1px solid #e8ecf4',
                  zIndex: 1000,
                }}
              >
                <div className="px-4 py-3" style={{ borderBottom: '1px solid #e8ecf4' }}>
                  <p className="m-0 font-semibold" style={{ fontSize: 13, color: '#343a40' }}>Admin User</p>
                  <p className="m-0" style={{ fontSize: 12, color: '#74788d' }}>System Administrator</p>
                </div>
                <Link
                  href="/dashboard/admin/settings"
                  onClick={() => setShowAccountMenu(false)}
                  className="flex items-center gap-2 px-4 py-2.5 no-underline transition-colors"
                  style={{ fontSize: 13, color: '#505d69' }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <Settings size={14} style={{ color: '#74788d' }} />
                  Settings
                </Link>
                <div style={{ borderTop: '1px solid #e8ecf4' }} />
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full px-4 py-2.5 transition-colors"
                  style={{
                    fontSize: 13, color: '#ff3d60',
                    backgroundColor: 'transparent', border: 'none', cursor: 'pointer',
                    textAlign: 'left',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#fff5f7')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <LogOut size={14} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Click outside to close dropdowns */}
      {(showNotifications || showAccountMenu) && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => { setShowNotifications(false); setShowAccountMenu(false); }}
        />
      )}
    </header>
  );
}
