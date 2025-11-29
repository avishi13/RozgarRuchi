"use client";

import { useState, useRef, useEffect } from "react";
import { CheckCircleIcon, PlayCircleIcon, ArrowLeftIcon } from "@heroicons/react/24/solid";
import { PlayIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useParams } from "next/navigation";

// Course Data (Hardcoded for now)
const courses = {
    "cooking-basics": {
        title: "Learn Cooking with Basic Recipes by Sanjeev Kapoor",
        instructor: "Sanjeev Kapoor",
        description: "Master the art of Indian cooking with these essential daily recipes. Perfect for beginners and those looking to improve their culinary skills.",
        lectures: [
            { id: 1, title: "Lecture 1 - Roti / Chapati", src: "/courses/cooking/Roti.mp4", duration: "10:00" },
            { id: 2, title: "Lecture 2 - Paratha", src: "/courses/cooking/Parantha.mp4", duration: "12:00" },
            { id: 3, title: "Lecture 3 - Puri / Poori", src: "/courses/cooking/Puri.mp4", duration: "08:00" },
            { id: 4, title: "Lecture 4 - Rice", src: "/courses/cooking/Rice.mp4", duration: "09:00" },
            { id: 5, title: "Lecture 5 - Vegetable Pulao", src: "/courses/cooking/Vegetable Pulao.mp4", duration: "15:00" },
            { id: 6, title: "Lecture 6 - How to set Curd/ Dahi", src: "/courses/cooking/How to set yogurt⧸curd？.mp4", duration: "05:00" },
            { id: 7, title: "Lecture 7 - Raita / Masala Dahi", src: "/courses/cooking/Raita ｜ Chef Anupa.mp4", duration: "06:00" },
            { id: 8, title: "Lecture 8 - How to make Paneer", src: "/courses/cooking/How to make Homemade Paneer (Cottage Cheese).mp4", duration: "11:00" },
            { id: 9, title: "Lecture 9 - Dal", src: "/courses/cooking/Dal.mp4", duration: "14:00" },
        ]
    }
};

export default function CoursePlayer() {
    const params = useParams();
    const courseId = params.courseId as string;
    const course = courses[courseId as keyof typeof courses];

    const [currentLectureIndex, setCurrentLectureIndex] = useState(0);
    const [completedLectures, setCompletedLectures] = useState<number[]>([]);
    const videoRef = useRef<HTMLVideoElement>(null);

    // Load progress from localStorage on mount
    useEffect(() => {
        const savedProgress = localStorage.getItem(`course-progress-${courseId}`);
        if (savedProgress) {
            setCompletedLectures(JSON.parse(savedProgress));
        }
    }, [courseId]);

    // Save progress to localStorage
    useEffect(() => {
        localStorage.setItem(`course-progress-${courseId}`, JSON.stringify(completedLectures));
    }, [completedLectures, courseId]);

    if (!course) {
        return <div className="p-8 text-center">Course not found</div>;
    }

    const currentLecture = course.lectures[currentLectureIndex];
    const progress = Math.round((completedLectures.length / course.lectures.length) * 100);

    const handleVideoEnd = () => {
        if (!completedLectures.includes(currentLecture.id)) {
            setCompletedLectures([...completedLectures, currentLecture.id]);
        }
    };

    const toggleComplete = (id: number) => {
        if (completedLectures.includes(id)) {
            setCompletedLectures(completedLectures.filter(lid => lid !== id));
        } else {
            setCompletedLectures([...completedLectures, id]);
        }
    };

    return (
        <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 shadow-sm px-6 py-4 flex items-center justify-between z-10">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard/worker" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                        <ArrowLeftIcon className="w-6 h-6" />
                    </Link>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1">{course.title}</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Instructor: {course.instructor}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{progress}% Complete</div>
                        <div className="w-32 h-2 bg-gray-200 rounded-full mt-1 overflow-hidden">
                            <div className="h-full bg-green-500 transition-all duration-500" style={{ width: `${progress}%` }} />
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
                {/* Main Video Area */}
                <main className="flex-1 bg-black flex flex-col justify-center relative">
                    <video
                        key={currentLecture.src} // Force reload on source change
                        ref={videoRef}
                        controls
                        className="w-full h-full max-h-[calc(100vh-140px)] object-contain"
                        src={currentLecture.src}
                        onEnded={handleVideoEnd}
                    >
                        Your browser does not support the video tag.
                    </video>
                </main>

                {/* Sidebar Playlist */}
                <aside className="w-full lg:w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 overflow-y-auto">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                        <h2 className="font-bold text-gray-900 dark:text-white mb-2">Course Content</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{completedLectures.length} / {course.lectures.length} Lectures Completed</p>
                    </div>
                    <div className="divide-y divide-gray-100 dark:divide-gray-700">
                        {course.lectures.map((lecture, index) => {
                            const isActive = index === currentLectureIndex;
                            const isCompleted = completedLectures.includes(lecture.id);

                            return (
                                <div
                                    key={lecture.id}
                                    className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer ${isActive ? 'bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-600' : ''}`}
                                    onClick={() => setCurrentLectureIndex(index)}
                                >
                                    <div className="flex items-start gap-3">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleComplete(lecture.id);
                                            }}
                                            className={`mt-1 flex-shrink-0 ${isCompleted ? 'text-green-500' : 'text-gray-300 hover:text-gray-400'}`}
                                        >
                                            <CheckCircleIcon className="w-5 h-5" />
                                        </button>
                                        <div className="flex-1">
                                            <h3 className={`text-sm font-medium mb-1 ${isActive ? 'text-indigo-700 dark:text-indigo-400' : 'text-gray-700 dark:text-gray-300'}`}>
                                                {lecture.title}
                                            </h3>
                                            <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 gap-2">
                                                <PlayCircleIcon className="w-4 h-4" />
                                                <span>{lecture.duration}</span>
                                            </div>
                                        </div>
                                        {isActive && (
                                            <div className="self-center">
                                                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </aside>
            </div>
        </div>
    );
}
