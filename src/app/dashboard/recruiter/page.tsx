"use client";

import React, { useState, useEffect } from "react";
import {
    PlusCircleIcon,
    ClipboardDocumentListIcon,
    UsersIcon,
    Bars3Icon,
    XMarkIcon,
    PencilSquareIcon,
    TrashIcon
} from "@heroicons/react/24/outline";

export default function RecruiterDashboard() {
    const [activeTab, setActiveTab] = useState("my-jobs");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Shared State
    const [editingJob, setEditingJob] = useState<any>(null);
    const [viewingJobId, setViewingJobId] = useState<string | null>(null);

    const handleEditJob = (job: any) => {
        setEditingJob(job);
        setActiveTab("post-job");
    };

    const handleViewApplicants = (jobId: string) => {
        setViewingJobId(jobId);
        setActiveTab("applications");
    };

    const menuItems = [
        { id: "post-job", label: "Post a Job", icon: PlusCircleIcon },
        { id: "my-jobs", label: "My Jobs", icon: ClipboardDocumentListIcon },
        { id: "applications", label: "Applications", icon: UsersIcon },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case "post-job":
                return <PostJobSection editingJob={editingJob} setEditingJob={setEditingJob} setActiveTab={setActiveTab} />;
            case "my-jobs":
                return <MyJobsSection onEdit={handleEditJob} onViewApplicants={handleViewApplicants} />;
            case "applications":
                return <ApplicationsSection jobId={viewingJobId} />;
            default:
                return <MyJobsSection onEdit={handleEditJob} onViewApplicants={handleViewApplicants} />;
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
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Employer</div>
                    <div className="flex items-center space-x-3 mb-6">
                        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                            SJ
                        </div>
                        <div>
                            <div className="font-medium text-gray-900 dark:text-white">Sharma Ji</div>
                            <div className="text-xs text-gray-500">Kirana Store</div>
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
                                // Reset states when switching tabs manually
                                if (item.id === 'post-job') setEditingJob(null);
                                if (item.id === 'applications') setViewingJobId(null);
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
                    <span className="font-semibold text-gray-900 dark:text-gray-100">Recruiter Dashboard</span>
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

function PostJobSection({ editingJob, setEditingJob, setActiveTab }: { editingJob?: any, setEditingJob: any, setActiveTab: any }) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        salary: "",
        location: "",
        experience: "Fresher",
        type: "Full-time",
        description: "",
        postedBy: ""
    });

    useEffect(() => {
        if (editingJob) {
            setFormData({
                title: editingJob.title,
                salary: editingJob.salary,
                location: editingJob.location,
                experience: editingJob.experience,
                type: editingJob.type,
                description: editingJob.description,
                postedBy: editingJob.postedBy
            });
        }
    }, [editingJob]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const url = editingJob ? `/api/jobs/${editingJob._id}` : "/api/jobs";
            const method = editingJob ? "PATCH" : "POST";

            const response = await fetch(url, {
                method: method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                alert(editingJob ? "Job updated successfully! 🎉" : "Job posted successfully! 🎉");
                setFormData({
                    title: "",
                    salary: "",
                    location: "",
                    experience: "Fresher",
                    type: "Full-time",
                    description: "",
                    postedBy: ""
                });
                setEditingJob(null);
                setActiveTab("my-jobs");
            } else {
                alert(`Error: ${data.error || "Failed to save job"}`);
            }
        } catch (error) {
            console.error("Error saving job:", error);
            alert("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {editingJob ? "Edit Job" : "Post a New Job"}
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Job Title</label>
                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            type="text"
                            placeholder="e.g. Shop Helper, Cook"
                            className="w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-3 py-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Salary Offer</label>
                        <input
                            name="salary"
                            value={formData.salary}
                            onChange={handleChange}
                            type="text"
                            placeholder="e.g. ₹12,000/month"
                            className="w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-3 py-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Location</label>
                        <input
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            type="text"
                            placeholder="e.g. Andheri East"
                            className="w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-3 py-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Experience Required</label>
                        <select
                            name="experience"
                            value={formData.experience}
                            onChange={handleChange}
                            className="w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-3 py-2"
                        >
                            <option>Fresher</option>
                            <option>1-2 Years</option>
                            <option>3-5 Years</option>
                            <option>5+ Years</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Work Type</label>
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            className="w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-3 py-2"
                        >
                            <option>Full-time</option>
                            <option>Part-time</option>
                            <option>Contract</option>
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Contact Number (Posted By)</label>
                        <input
                            name="postedBy"
                            value={formData.postedBy}
                            onChange={handleChange}
                            required
                            type="tel"
                            placeholder="e.g. 9876543210"
                            className="w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-3 py-2"
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Describe the work..."
                            className="w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-3 py-2"
                        ></textarea>
                    </div>
                    <div className="md:col-span-2 flex justify-end gap-3">
                        {editingJob && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditingJob(null);
                                    setFormData({
                                        title: "",
                                        salary: "",
                                        location: "",
                                        experience: "Fresher",
                                        type: "Full-time",
                                        description: "",
                                        postedBy: ""
                                    });
                                }}
                                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                        )}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {loading ? 'Saving...' : (editingJob ? 'Update Job' : 'Post Job')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function MyJobsSection({ onEdit, onViewApplicants }: { onEdit: (job: any) => void, onViewApplicants: (id: string) => void }) {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchJobs = async () => {
        try {
            const response = await fetch("/api/jobs");
            const data = await response.json();
            if (data.success) {
                setJobs(data.data);
            }
        } catch (error) {
            console.error("Error fetching jobs:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleDelete = async (jobId: string) => {
        if (!confirm("Are you sure you want to delete this job?")) return;

        try {
            const response = await fetch(`/api/jobs/${jobId}`, {
                method: "DELETE",
            });
            if (response.ok) {
                fetchJobs(); // Refresh list
            } else {
                alert("Failed to delete job");
            }
        } catch (error) {
            console.error("Error deleting job:", error);
        }
    };

    const handleClose = async (jobId: string) => {
        try {
            const response = await fetch(`/api/jobs/${jobId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "Closed" }),
            });
            if (response.ok) {
                fetchJobs(); // Refresh list
            }
        } catch (error) {
            console.error("Error closing job:", error);
        }
    };

    if (loading) {
        return <div className="p-6 text-center text-gray-500">Loading jobs...</div>;
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Posted Jobs</h2>
            <div className="grid gap-4">
                {jobs.length === 0 ? (
                    <div className="text-center py-10 bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                        <p className="text-gray-500">No jobs posted yet.</p>
                    </div>
                ) : (
                    jobs.map((job) => (
                        <div key={job._id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-3">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{job.title}</h3>
                                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${job.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                        {job.status}
                                    </span>
                                </div>
                                <p className="text-gray-500 text-sm mt-1">
                                    Posted {new Date(job.createdAt).toLocaleDateString()} • {job.location} • {job.salary}
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => onEdit(job)}
                                    className="flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 text-sm"
                                >
                                    <PencilSquareIcon className="w-4 h-4 mr-2" /> Edit
                                </button>
                                {job.status === 'Active' ? (
                                    <button
                                        onClick={() => handleClose(job._id)}
                                        className="flex items-center px-3 py-2 border border-orange-200 text-orange-600 rounded-md hover:bg-orange-50 dark:hover:bg-orange-900/20 text-sm"
                                    >
                                        <XMarkIcon className="w-4 h-4 mr-2" /> Close
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => handleDelete(job._id)}
                                        className="flex items-center px-3 py-2 border border-red-200 text-red-600 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 text-sm"
                                    >
                                        <TrashIcon className="w-4 h-4 mr-2" /> Delete
                                    </button>
                                )}
                                <button
                                    onClick={() => onViewApplicants(job._id)}
                                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm"
                                >
                                    View Applicants
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

function ApplicationsSection({ jobId }: { jobId: string | null }) {
    const [applicants, setApplicants] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (jobId) {
            const fetchApplicants = async () => {
                setLoading(true);
                try {
                    const response = await fetch(`/api/jobs/${jobId}/applicants`);
                    const data = await response.json();
                    if (data.success) {
                        setApplicants(data.data);
                    }
                } catch (error) {
                    console.error("Error fetching applicants:", error);
                } finally {
                    setLoading(false);
                }
            };
            fetchApplicants();
        } else {
            setApplicants([]);
        }
    }, [jobId]);

    if (!jobId) {
        return (
            <div className="text-center py-10">
                <p className="text-gray-500">Select a job to view applicants.</p>
            </div>
        );
    }

    if (loading) {
        return <div className="p-6 text-center text-gray-500">Loading applicants...</div>;
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Recent Applications</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700/50">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Applicant</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Contact</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Experience</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {applicants.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-4 text-center text-gray-500">No applicants yet.</td>
                            </tr>
                        ) : (
                            applicants.map((app) => (
                                <tr key={app._id}>
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{app.applicant.name}</td>
                                    <td className="px-6 py-4 text-gray-500">{app.applicant.mobile}</td>
                                    <td className="px-6 py-4 text-gray-500">{app.applicant.experience}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs ${app.status === 'Shortlisted' ? 'bg-green-100 text-green-700' :
                                                app.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                                    'bg-yellow-100 text-yellow-700'
                                            }`}>
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 flex gap-2">
                                        <button className="text-green-600 hover:text-green-800 font-medium text-sm">Shortlist</button>
                                        <button className="text-red-600 hover:text-red-800 font-medium text-sm">Reject</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
