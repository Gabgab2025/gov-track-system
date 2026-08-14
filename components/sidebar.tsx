'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';
import {
  FolderKanban, Users, Settings, LogOut, Menu, X,
  LayoutDashboard, FileText, DollarSign, Gavel,
  ClipboardCheck, Eye, ChevronDown, ChevronRight,
  ListChecks, Briefcase, Bell, ChevronLeft
} from 'lucide-react';

interface SidebarProps {
  userRole?: string;
  userEmail?: string;
  isCollapsed?: boolean;
  setIsCollapsed?: (collapsed: boolean) => void;
}

export function Sidebar({ userRole, userEmail, isCollapsed: externalIsCollapsed, setIsCollapsed: externalSetIsCollapsed }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [internalIsCollapsed, setInternalIsCollapsed] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const supabase = createClient();

  const isCollapsed = externalIsCollapsed !== undefined ? externalIsCollapsed : internalIsCollapsed;
  const setIsCollapsed = externalSetIsCollapsed || setInternalIsCollapsed;

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/auth/login');
  };

  const toggleMenu = (label: string) => {
    setExpandedMenus(prev =>
      prev.includes(label) ? prev.filter(m => m !== label) : [...prev, label]
    );
  };

  const getNavItems = () => {
    const roleBasedItems: Record<string, Array<{
      href: string;
      label: string;
      icon: any;
      description?: string;
      children?: Array<{ href: string; label: string }>;
    }>> = {
      'System_Administrator': [
        { href: '/dashboard/admin', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/projects', label: 'All Projects', icon: FolderKanban },
        {
          href: '#proposals', label: 'Proposals', icon: FileText,
          children: [
            { href: '/dashboard/planner', label: 'All Proposals' },
            { href: '/dashboard/planner/new-proposal', label: 'New Proposal' },
          ]
        },
        { href: '/dashboard/ldc', label: 'Development Council', icon: ListChecks },
        { href: '/dashboard/budget', label: 'Budget', icon: DollarSign },
        { href: '/dashboard/bac', label: 'BAC', icon: Gavel },
        { href: '/dashboard/contractor', label: 'Contractor', icon: Briefcase },
        { href: '/dashboard/inspector', label: 'Inspector', icon: ClipboardCheck },
        { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
        { href: '/dashboard/admin/users', label: 'Users', icon: Users },
        { href: '/dashboard/admin/settings', label: 'Settings', icon: Settings },
      ],
      'Planner': [
        { href: '/dashboard/planner', label: 'My Dashboard', icon: LayoutDashboard },
        { href: '/dashboard/planner/new-proposal', label: 'New Proposal', icon: FileText },
        { href: '/projects', label: 'All Projects', icon: FolderKanban },
        { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
      ],
      'Development_Council': [
        { href: '/dashboard/ldc', label: 'My Dashboard', icon: LayoutDashboard },
        { href: '/dashboard/ldc/generate-aip', label: 'Generate AIP', icon: FileText },
        { href: '/projects', label: 'All Projects', icon: FolderKanban },
        { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
      ],
      'Budget_Officer': [
        { href: '/dashboard/budget', label: 'My Dashboard', icon: LayoutDashboard },
        { href: '/dashboard/budget', label: 'Budget Allocation', icon: DollarSign },
        { href: '/projects', label: 'All Projects', icon: FolderKanban },
        { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
      ],
      'BAC_Secretariat': [
        { href: '/dashboard/bac', label: 'My Dashboard', icon: LayoutDashboard },
        { href: '/dashboard/bac', label: 'Manage Bids', icon: Gavel },
        { href: '/projects', label: 'All Projects', icon: FolderKanban },
        { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
      ],
      'Technical_Inspector': [
        { href: '/dashboard/inspector', label: 'My Dashboard', icon: LayoutDashboard },
        { href: '/dashboard/inspector', label: 'Inspections', icon: ClipboardCheck },
        { href: '/projects', label: 'All Projects', icon: FolderKanban },
        { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
      ],
      'Contractor': [
        { href: '/dashboard/contractor', label: 'My Dashboard', icon: LayoutDashboard },
        { href: '/dashboard/contractor', label: 'Open Bids', icon: Gavel },
        { href: '/projects', label: 'All Projects', icon: FolderKanban },
        { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
      ],
      'Public_User': [
        { href: '/projects', label: 'Public Projects', icon: Eye },
      ],
    };
    return roleBasedItems[userRole || 'Public_User'] || [{ href: '/projects', label: 'Public Projects', icon: Eye }];
  };

  const navItems = getNavItems();

  const getRoleDisplayName = () => {
    if (!userRole) return 'Guest';
    return userRole.replace(/_/g, ' ');
  };

  const isItemActive = (href: string) => {
    if (href.startsWith('#')) return false;
    return pathname === href || pathname.startsWith(href + '/');
  };

  const hasActiveChild = (children?: Array<{ href: string; label: string }>) => {
    return children?.some(child => isItemActive(child.href)) || false;
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo Area - Dark background like Nazox */}
      <div
        className="flex items-center justify-between px-5 flex-shrink-0"
        style={{
          backgroundColor: '#252b3b',
          height: '70px',
          minHeight: '70px',
        }}
      >
        {!isCollapsed && (
          <Link href="/dashboard" className="flex items-center gap-2 no-underline">
            <div
              className="flex items-center justify-center rounded"
              style={{ width: 32, height: 32, backgroundColor: '#5664d2' }}
            >
              <span className="text-white font-bold text-sm">BT</span>
            </div>
            <span className="text-white font-bold text-base tracking-wide">BuildTrack</span>
          </Link>
        )}
        {isCollapsed && (
          <div
            className="flex items-center justify-center rounded mx-auto"
            style={{ width: 32, height: 32, backgroundColor: '#5664d2' }}
          >
            <span className="text-white font-bold text-sm">BT</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex items-center justify-center text-white/60 hover:text-white transition-colors"
          style={{ width: 24, height: 24 }}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Sidebar Body - White background */}
      <div
        className="flex-1 overflow-y-auto"
        style={{ backgroundColor: '#ffffff' }}
      >
        {/* User info strip */}
        {!isCollapsed && userEmail && (
          <div
            className="px-6 py-3 border-b"
            style={{ borderColor: '#e8ecf4' }}
          >
            <p className="text-xs font-semibold truncate" style={{ color: '#343a40' }}>
              {userEmail.split('@')[0]}
            </p>
            <p className="text-xs truncate" style={{ color: '#74788d' }}>
              {getRoleDisplayName()}
            </p>
          </div>
        )}

        {/* MENU section */}
        <div className="pt-2">
          {!isCollapsed && (
            <div className="nz-menu-label">Menu</div>
          )}

          <ul className="list-none p-0 m-0">
            {navItems.slice(0, navItems.length > 4 ? Math.ceil(navItems.length / 2) : navItems.length).map((item) => {
              const Icon = item.icon;
              const active = isItemActive(item.href) || hasActiveChild(item.children);
              const hasChildren = item.children && item.children.length > 0;
              const isExpanded = expandedMenus.includes(item.label) || hasActiveChild(item.children);

              return (
                <li key={item.label}>
                  {hasChildren ? (
                    <>
                      <button
                        onClick={() => toggleMenu(item.label)}
                        className={cn(
                          'nz-menu-item w-full text-left',
                          active && 'active'
                        )}
                        style={isCollapsed ? { padding: '10px', justifyContent: 'center' } : {}}
                      >
                        <Icon size={18} className="flex-shrink-0 mr-3" style={{ color: active ? '#5664d2' : '#74788d' }} />
                        {!isCollapsed && (
                          <>
                            <span className="flex-1">{item.label}</span>
                            <ChevronDown
                              size={14}
                              className="transition-transform duration-200"
                              style={{
                                transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)',
                                color: '#74788d'
                              }}
                            />
                          </>
                        )}
                      </button>
                      {!isCollapsed && isExpanded && (
                        <ul className="list-none p-0 m-0 nz-submenu">
                          {item.children?.map(child => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setIsMobileOpen(false)}
                                className={cn(
                                  'nz-submenu-item',
                                  isItemActive(child.href) && 'active'
                                )}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={cn('nz-menu-item', active && 'active')}
                      style={isCollapsed ? { padding: '10px', justifyContent: 'center' } : {}}
                      title={isCollapsed ? item.label : undefined}
                    >
                      <Icon
                        size={18}
                        className="flex-shrink-0"
                        style={{
                          color: active ? '#5664d2' : '#74788d',
                          marginRight: isCollapsed ? 0 : 12
                        }}
                      />
                      {!isCollapsed && (
                        <span>{item.label}</span>
                      )}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* PAGES section - for admin with many items */}
          {navItems.length > 4 && !isCollapsed && (
            <div className="nz-menu-label" style={{ marginTop: 8 }}>Pages</div>
          )}

          <ul className="list-none p-0 m-0">
            {navItems.length > 4 && navItems.slice(Math.ceil(navItems.length / 2)).map((item) => {
              const Icon = item.icon;
              const active = isItemActive(item.href) || hasActiveChild(item.children);
              const hasChildren = item.children && item.children.length > 0;
              const isExpanded = expandedMenus.includes(item.label) || hasActiveChild(item.children);

              return (
                <li key={item.label + '_2'}>
                  {hasChildren ? (
                    <>
                      <button
                        onClick={() => toggleMenu(item.label)}
                        className={cn('nz-menu-item w-full text-left', active && 'active')}
                        style={isCollapsed ? { padding: '10px', justifyContent: 'center' } : {}}
                      >
                        <Icon size={18} className="flex-shrink-0 mr-3" style={{ color: active ? '#5664d2' : '#74788d' }} />
                        {!isCollapsed && (
                          <>
                            <span className="flex-1">{item.label}</span>
                            <ChevronDown size={14} className="transition-transform duration-200"
                              style={{ transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)', color: '#74788d' }}
                            />
                          </>
                        )}
                      </button>
                      {!isCollapsed && isExpanded && (
                        <ul className="list-none p-0 m-0 nz-submenu">
                          {item.children?.map(child => (
                            <li key={child.href}>
                              <Link href={child.href} onClick={() => setIsMobileOpen(false)}
                                className={cn('nz-submenu-item', isItemActive(child.href) && 'active')}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={cn('nz-menu-item', active && 'active')}
                      style={isCollapsed ? { padding: '10px', justifyContent: 'center' } : {}}
                      title={isCollapsed ? item.label : undefined}
                    >
                      <Icon size={18} className="flex-shrink-0"
                        style={{ color: active ? '#5664d2' : '#74788d', marginRight: isCollapsed ? 0 : 12 }}
                      />
                      {!isCollapsed && <span>{item.label}</span>}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div
        className="flex-shrink-0 border-t"
        style={{ backgroundColor: '#ffffff', borderColor: '#e8ecf4' }}
      >
        <button
          onClick={handleLogout}
          className="nz-menu-item w-full"
          style={isCollapsed ? { padding: '12px', justifyContent: 'center' } : { padding: '12px 24px' }}
        >
          <LogOut size={18} style={{ color: '#74788d', marginRight: isCollapsed ? 0 : 12, flexShrink: 0 }} />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-5 left-4 z-50 flex items-center justify-center rounded"
        style={{
          width: 36, height: 36,
          backgroundColor: '#252b3b',
          color: '#ffffff',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 h-screen z-40 nz-sidebar-transition flex flex-col',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
        style={{
          width: isCollapsed ? 70 : 240,
          backgroundColor: '#ffffff',
          borderRight: '1px solid #e8ecf4',
          boxShadow: '0 0 15px rgba(0,0,0,0.05)',
        }}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
