"use client";

import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";

export default function NotificationsPage() {
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const [notifications, setNotifications] = useState([
    { id: 1, title: "New project proposal submitted", description: "Construction of Barangay Road - Barangay 1 has been submitted for review", time: "5 minutes ago", unread: true, category: "Proposal" },
    { id: 2, title: "Budget allocation approved", description: "\u20b15,000,000 has been allocated for Infrastructure projects", time: "1 hour ago", unread: true, category: "Budget" },
    { id: 3, title: "Milestone completed", description: "Foundation Work milestone completed for Project #42", time: "2 hours ago", unread: false, category: "Progress" },
    { id: 4, title: "New bid submission", description: "Alpha Construction Corp. submitted a bid for \u20b14,800,000", time: "3 hours ago", unread: false, category: "Bidding" },
    { id: 5, title: "Project status changed", description: "Water System Improvement moved to In Progress status", time: "5 hours ago", unread: false, category: "Status" },
    { id: 6, title: "Inspection report submitted", description: "Technical Inspector submitted report for Project #38", time: "1 day ago", unread: false, category: "Inspection" },
  ]);

  const filteredNotifications = filter === "unread"
    ? notifications.filter(n => n.unread)
    : notifications;

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getCategoryBadge = (category: string) => {
    const map: Record<string, string> = {
      'Proposal': 'badge-soft-primary',
      'Budget': 'badge-soft-success',
      'Progress': 'badge-soft-info',
      'Bidding': 'badge-soft-warning',
      'Status': 'badge-soft-secondary',
      'Inspection': 'badge-soft-info',
    };
    return map[category] || 'badge-soft-secondary';
  };

  return (
    <DashboardLayout
      pageTitle="Notifications"
      breadcrumb={[{ label: 'Home' }, { label: 'Notifications' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>Notifications</h4>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>
              You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  backgroundColor: '#5664d2', color: '#fff',
                  padding: '7px 14px', borderRadius: 4,
                  fontSize: 13, fontWeight: 500, border: 'none', cursor: 'pointer',
                }}
              >
                <CheckCheck size={14} />
                Mark all read
              </button>
            )}
          </div>
        </div>

        {/* Notifications Card */}
        <div className="nz-card">
          {/* Tabs */}
          <div style={{ padding: '0 20px', borderBottom: '1px solid #e8ecf4' }}>
            <div className="nz-nav-tabs" style={{ marginBottom: 0, borderBottom: 'none' }}>
              {[
                { key: 'all', label: 'All Notifications' },
                { key: 'unread', label: `Unread (${unreadCount})` },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key as 'all' | 'unread')}
                  className={`nz-nav-tab ${filter === tab.key ? 'active' : ''}`}
                  style={{ background: 'none', border: 'none' }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notification List */}
          <div>
            {filteredNotifications.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px 20px' }}>
                <Bell size={40} style={{ color: '#d4d8e2', margin: '0 auto 12px' }} />
                <p style={{ fontSize: 14, color: '#74788d', margin: 0 }}>No notifications</p>
              </div>
            ) : (
              filteredNotifications.map((notification, index) => (
                <div
                  key={notification.id}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: 16,
                    padding: '16px 20px',
                    borderBottom: index < filteredNotifications.length - 1 ? '1px solid #f1f5f7' : 'none',
                    backgroundColor: notification.unread ? 'rgba(86,100,210,0.03)' : 'transparent',
                    transition: 'background 0.15s',
                  }}
                >
                  {/* Icon */}
                  <div
                    style={{
                      width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                      backgroundColor: 'rgba(86,100,210,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    <Bell size={16} style={{ color: '#5664d2' }} />
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                      <div>
                        <p
                          style={{
                            fontSize: 13, fontWeight: notification.unread ? 600 : 500,
                            color: '#343a40', margin: 0,
                          }}
                        >
                          {notification.title}
                        </p>
                        <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0' }}>
                          {notification.description}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                          <span className={getCategoryBadge(notification.category)}>
                            {notification.category}
                          </span>
                          <span style={{ fontSize: 12, color: '#74788d' }}>{notification.time}</span>
                          {notification.unread && (
                            <span
                              style={{
                                width: 6, height: 6, borderRadius: '50%',
                                backgroundColor: '#5664d2', display: 'inline-block',
                              }}
                            />
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                        {notification.unread && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="nz-action-btn nz-action-edit"
                            title="Mark as read"
                          >
                            <CheckCheck size={14} />
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="nz-action-btn nz-action-delete"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
