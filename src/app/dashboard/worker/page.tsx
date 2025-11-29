"use client";

import { useState } from "react";
import Link from "next/link";
import {
    UserCircleIcon,
    BriefcaseIcon,
    DocumentCheckIcon,
    AcademicCapIcon,
    Bars3Icon,
    XMarkIcon
} from "@heroicons/react/24/outline";

export default function WorkerDashboard() {
    const [activeTab, setActiveTab] = useState("jobs");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const menuItems = [
        { id: "profile", label: "Profile", icon: UserCircleIcon },
        { id: "jobs", label: "Job Listings", icon: BriefcaseIcon },
        { id: "applications", label: "My Applications", icon: DocumentCheckIcon },
        { id: "courses", label: "Courses", icon: AcademicCapIcon },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case "profile":
                return <ProfileSection />;
            case "jobs":
                return <JobsSection />;
            case "applications":
                return <ApplicationsSection />;
            case "courses":
                return <CoursesSection />;
            default:
                return <JobsSection />;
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
                <nav className="p-4 space-y-2">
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
                    <span className="font-semibold text-gray-900 dark:text-gray-100">Worker Dashboard</span>
                    <div className="w-6" /> {/* Spacer */}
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

// Sub-components (Placeholders with real-ish UI)

function ProfileSection() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Profile</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
                <div className="flex items-center space-x-4 mb-6">
                    <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-2xl font-bold">
                        JD
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">John Doe</h3>
                        <p className="text-gray-500">Electrician • 5 Years Exp.</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                        <input type="text" defaultValue="John Doe" className="w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-3 py-2" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
                        <input type="text" defaultValue="+91 98765 43210" disabled className="w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 px-3 py-2 opacity-70" />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Skills</label>
                        <div className="flex flex-wrap gap-2 mb-2">
                            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">Wiring</span>
                            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">Appliance Repair</span>
                        </div>
                        <input type="text" placeholder="Add a skill..." className="w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-3 py-2" />
                    </div>
                </div>
                <div className="mt-6 flex justify-end">
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">Save Changes</button>
                </div>
            </div>
        </div>
    );
}

function JobsSection() {
    const jobs = [
        { id: 1, title: "House Electrician", salary: "₹15,000/mo", location: "Mumbai, Andheri", type: "Full-time" },
        { id: 2, title: "AC Repair Technician", salary: "₹500/visit", location: "Mumbai, Bandra", type: "Part-time" },
        { id: 3, title: "Shop Helper", salary: "₹10,000/mo", location: "Mumbai, Dadar", type: "Full-time" },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Available Jobs</h2>
            <div className="grid gap-4">
                {jobs.map((job) => (
                    <div key={job.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{job.title}</h3>
                                <p className="text-gray-500 text-sm mt-1">{job.location} • {job.type}</p>
                            </div>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">{job.salary}</span>
                        </div>
                        <div className="mt-4 flex gap-3">
                            <button className="flex-1 bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors">Apply Now</button>
                            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700">Details</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ApplicationsSection() {
    const applications = [
        { id: 1, title: "Driver for Family", status: "Shortlisted", date: "2 days ago" },
        { id: 2, title: "Office Cleaner", status: "Pending", date: "5 days ago" },
        { id: 3, title: "Plumber Assistant", status: "Rejected", date: "1 week ago" },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Shortlisted": return "bg-blue-100 text-blue-700";
            case "Hired": return "bg-green-100 text-green-700";
            case "Rejected": return "bg-red-100 text-red-700";
            default: return "bg-yellow-100 text-yellow-700";
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Applications</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700/50">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Job Role</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Applied On</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {applications.map((app) => (
                            <tr key={app.id}>
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{app.title}</td>
                                <td className="px-6 py-4 text-gray-500">{app.date}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                                        {app.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function CoursesSection() {
    const courses = [
        { id: 1, title: "Basic Housekeeping Safety", duration: "2 Hours", type: "Free", link: "#" },
        { id: 2, title: "Learn Cooking with Basic Recipes", duration: "2 Hours", type: "Free", link: "/dashboard/worker/courses/cooking-basics" },
        { id: 3, title: "English for Drivers", duration: "3 Hours", type: "Free", link: "#" },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Skill Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                    <div key={course.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-4xl">
                            <AcademicCapIcon className="w-12 h-12 opacity-50" />
                        </div>
                        <div className="p-5">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-gray-900 dark:text-white">{course.title}</h3>
                                <span className={`text-xs font-bold px-2 py-1 rounded ${course.type === 'Free' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                    {course.type}
                                </span>
                            </div>
                            <p className="text-sm text-gray-500 mb-4">{course.duration} • Online</p>
                            {course.link !== "#" ? (
                                <Link href={course.link} className="block w-full py-2 text-center border border-indigo-600 text-indigo-600 rounded-md hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
                                    Start Learning
                                </Link>
                            ) : (
                                <button className="w-full py-2 border border-gray-300 text-gray-400 rounded-md cursor-not-allowed">
                                    Coming Soon
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
