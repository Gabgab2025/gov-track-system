'use client';

import { Sidebar } from '@/components/sidebar';
import { TopNavbar } from '@/components/top-navbar';
import { useState } from 'react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  userRole?: string;
  userEmail?: string;
  pageTitle?: string;
  breadcrumb?: Array<{ label: string; href?: string }>;
}

export function DashboardLayout({ children, userRole, userEmail, pageTitle, breadcrumb }: DashboardLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#f1f5f7' }}>
      <Sidebar
        userRole={userRole}
        userEmail={userEmail}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      {/* Main content area */}
      <div
        className="flex flex-col flex-1 min-w-0 transition-all duration-300"
        style={{ marginLeft: isCollapsed ? 70 : 240 }}
      >
        <TopNavbar />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            {/* Page Title Box */}
            {pageTitle && (
              <div className="nz-page-title flex items-center justify-between">
                <div>
                  <h4
                    className="m-0 font-semibold"
                    style={{ fontSize: 16, color: '#343a40' }}
                  >
                    {pageTitle}
                  </h4>
                  {breadcrumb && breadcrumb.length > 0 && (
                    <nav className="nz-breadcrumb mt-1">
                      {breadcrumb.map((item, index) => (
                        <span key={index} className="flex items-center gap-1">
                          {index > 0 && (
                            <span style={{ color: '#74788d', fontSize: 12 }}>›</span>
                          )}
                          {item.href ? (
                            <a href={item.href}>{item.label}</a>
                          ) : (
                            <span style={{ color: '#505d69' }}>{item.label}</span>
                          )}
                        </span>
                      ))}
                    </nav>
                  )}
                </div>
              </div>
            )}
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer
          className="flex-shrink-0 flex items-center justify-between px-6 py-4"
          style={{
            backgroundColor: '#ffffff',
            borderTop: '1px solid #e8ecf4',
            fontSize: 13,
            color: '#74788d',
          }}
        >
          <span>2024 © BuildTrack-LGU</span>
          <span>Philippine Local Government Unit Project Tracking System</span>
        </footer>
      </div>
    </div>
  );
}

