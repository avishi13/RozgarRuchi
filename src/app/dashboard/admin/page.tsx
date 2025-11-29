"use client";

import { useState } from "react";
import {
    ChartBarIcon,
    UsersIcon,
    BriefcaseIcon,
    ClockIcon,
    Bars3Icon,
    XMarkIcon,
    TrashIcon,
    NoSymbolIcon
} from "@heroicons/react/24/outline";

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState("overview");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const menuItems = [
        { id: "overview", label: "Overview", icon: ChartBarIcon },
        { id: "users", label: "Manage Users", icon: UsersIcon },
        { id: "jobs", label: "Manage Jobs", icon: BriefcaseIcon },
        { id: "activity", label: "Activity Log", icon: ClockIcon },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case "overview":
                return <OverviewSection />;
            case "users":
                return <UsersSection />;
            case "jobs":
                return <JobsSection />;
            case "activity":
                return <ActivitySection />;
            default:
                return <OverviewSection />;
        }
    };

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-800 shadow-xl transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="flex items-center justify-between h-16 px-6 border-b border-gray-100 dark:border-gray-700">
                    <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">Rozgar Ruchi</h1>
                    <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-500">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="px-6 py-4">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Administrator</div>
                    <div className="flex items-center space-x-3 mb-6">
                        <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold">
                            AD
                        </div>
                        <div>
                            <div className="font-medium text-gray-900 dark:text-white">Admin User</div>
                            <div className="text-xs text-gray-500">Super Admin</div>
                        </div>
                    </div>
                </div>
                <nav className="px-4 space-y-2">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setActiveTab(item.id);
                                setSidebarOpen(false);
                            }}
                            className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors ${activeTab === item.id
                                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400"
                                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                                }`}
                        >
                            <item.icon className="w-5 h-5 mr-3" />
                            <span className="font-medium">{item.label}</span>
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="flex items-center justify-between h-16 px-6 bg-white dark:bg-gray-800 shadow-sm lg:hidden">
                    <button onClick={() => setSidebarOpen(true)} className="text-gray-500">
                        <Bars3Icon className="w-6 h-6" />
                    </button>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">Admin Dashboard</span>
                    <div className="w-6" />
                </header>

                <main className="flex-1 overflow-y-auto p-6">
                    <div className="max-w-5xl mx-auto">
                        {renderContent()}
                    </div>
                </main>
            </div>
        </div>
    );
}

function OverviewSection() {
    const stats = [
        { label: "Total Users", value: "1,234", change: "+12%", color: "bg-blue-500" },
        { label: "Active Jobs", value: "56", change: "+5%", color: "bg-green-500" },
        { label: "Applications", value: "892", change: "+24%", color: "bg-purple-500" },
        { label: "Daily Visits", value: "450", change: "+8%", color: "bg-orange-500" },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Platform Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`w-3 h-3 rounded-full ${stat.color}`} />
                            <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">{stat.change}</span>
                        </div>
                        <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                        <div className="text-sm text-gray-500">{stat.label}</div>
                    </div>
                ))}
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Registrations</h3>
                <div className="h-48 flex items-center justify-center text-gray-400 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-dashed border-gray-300 dark:border-gray-600">
                    Chart Placeholder
                </div>
            </div>
        </div>
    );
}

function UsersSection() {
    const users = [
        { id: 1, name: "John Doe", role: "Worker", status: "Active", joined: "2 days ago" },
        { id: 2, name: "Sharma Ji", role: "Recruiter", status: "Active", joined: "1 week ago" },
        { id: 3, name: "Spam User", role: "Worker", status: "Suspended", joined: "1 month ago" },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Users</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700/50">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">User</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Role</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{user.name}</td>
                                <td className="px-6 py-4 text-gray-500">{user.role}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 flex gap-2">
                                    <button className="text-red-600 hover:text-red-800" title="Suspend User">
                                        <NoSymbolIcon className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function JobsSection() {
    const jobs = [
        { id: 1, title: "House Electrician", postedBy: "Sharma Ji", status: "Active", reports: 0 },
        { id: 2, title: "Fake Job Scam", postedBy: "Scammer X", status: "Flagged", reports: 5 },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Jobs</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700/50">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Job Title</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Posted By</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {jobs.map((job) => (
                            <tr key={job.id}>
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{job.title}</td>
                                <td className="px-6 py-4 text-gray-500">{job.postedBy}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${job.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {job.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 flex gap-2">
                                    <button className="text-red-600 hover:text-red-800" title="Delete Job">
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function ActivitySection() {
    const activities = [
        { id: 1, user: "John Doe", action: "Applied for House Electrician", time: "10 mins ago" },
        { id: 2, user: "Sharma Ji", action: "Posted a new job", time: "1 hour ago" },
        { id: 3, user: "Admin User", action: "Suspended Spam User", time: "2 hours ago" },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Activity Log</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                <div className="space-y-6">
                    {activities.map((activity) => (
                        <div key={activity.id} className="flex items-start">
                            <div className="w-2 h-2 mt-2 rounded-full bg-indigo-500 mr-4" />
                            <div>
                                <p className="text-gray-900 dark:text-white font-medium">
                                    {activity.user} <span className="font-normal text-gray-500">{activity.action}</span>
                                </p>
                                <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
