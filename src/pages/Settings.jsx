import React from 'react';
import { User, Bell, Key } from 'lucide-react';

export default function Settings() {
  return (
    <div className="p-6 h-full flex flex-col overflow-auto max-w-4xl mx-auto w-full space-y-6">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">Settings</h1>
        <p className="text-sm text-textMuted mt-1">View and manage your account configurations.</p>
      </div>

      {/* Profile Section */}
      <section className="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <User className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-white">Profile Settings</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-textMuted mb-1.5">First Name</label>
            <input 
              type="text" 
              value="John" 
              readOnly 
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-textMuted cursor-not-allowed focus:outline-none" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-textMuted mb-1.5">Last Name</label>
            <input 
              type="text" 
              value="Smith" 
              readOnly 
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-textMuted cursor-not-allowed focus:outline-none" 
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-textMuted mb-1.5">Email Address</label>
            <input 
              type="email" 
              value="john@nexusiq.com" 
              readOnly 
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-textMuted cursor-not-allowed focus:outline-none" 
            />
          </div>
        </div>
      </section>

      {/* Notifications Section */}
      <section className="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-white">Notification Preferences</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">Email Alerts</p>
              <p className="text-xs text-textMuted mt-0.5">Receive daily notifications about new qualified leads and partner activity.</p>
            </div>
            <label className="relative inline-flex items-center cursor-not-allowed">
              <input type="checkbox" checked disabled className="sr-only peer" />
              <div className="w-9 h-5 bg-primary/40 border border-border rounded-full after:content-[''] after:absolute after:top-[2px] after:left-[18px] after:bg-white after:rounded-full after:h-4 after:w-4 transition-all"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">Weekly Pipeline Digest</p>
              <p className="text-xs text-textMuted mt-0.5">A comprehensive report of deal flows and manager updates sent every Friday.</p>
            </div>
            <label className="relative inline-flex items-center cursor-not-allowed">
              <input type="checkbox" checked disabled className="sr-only peer" />
              <div className="w-9 h-5 bg-primary/40 border border-border rounded-full after:content-[''] after:absolute after:top-[2px] after:left-[18px] after:bg-white after:rounded-full after:h-4 after:w-4 transition-all"></div>
            </label>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Key className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-white">Integrations</h2>
        </div>
        <div>
          <label className="block text-sm font-medium text-textMuted mb-1.5">Anthropic API Key</label>
          <input 
            type="password" 
            value="••••••••••••••••••••••••••••••••••••••••" 
            readOnly 
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-textMuted cursor-not-allowed focus:outline-none font-mono" 
          />
          <p className="text-xs text-textMuted mt-2">
            The API key is securely retrieved from environment configurations. To configure a custom key, please update the <code>.env</code> file.
          </p>
        </div>
      </section>
    </div>
  );
}
