"use client";
import React from "react";
import { useApp } from "@/context/AppContext";
import { CelebrationEffect, StarPopup } from "@/components/CelebrationEffect";
import { useState, useCallback } from "react";
import type { TabId } from "@/components/BottomNav";

interface HomePageProps {
    onNavigate: (tab: TabId) => void;
}

const todayTasks = [{
    id: "task-chinese",
    label: "语文复习",
    emoji: "📖",
    desc: "复习今天的学习内容",
    color: "bg-sky-50 border-sky-200",
    iconColor: "text-sky-500"
}, {
    id: "task-math",
    label: "数学练习",
    emoji: "🔢",
    desc: "做10道计算题",
    color: "bg-emerald-50 border-emerald-200",
    iconColor: "text-emerald-500"
}, {
    id: "task-reading",
    label: "阅读打卡",
    emoji: "📚",
    desc: "阅读30分钟",
    color: "bg-amber-50 border-amber-200",
    iconColor: "text-amber-500"
}];

export function HomePage(
    {
        onNavigate
    }: HomePageProps
) {
    const {
        state,
        completeTask,
        isTaskCompleted
    } = useApp();

    const [celebrationType, setCelebrationType] = useState<"stars" | "confetti" | null>(null);
    const [showStarPopup, setShowStarPopup] = useState(false);
    const completedCount = todayTasks.filter(t => isTaskCompleted(t.id)).length;
    const totalCount = todayTasks.length;
    const progress = totalCount > 0 ? completedCount / totalCount * 100 : 0;
    const allDone = completedCount === totalCount;

    const handleCompleteTask = useCallback((taskId: string) => {
        if (isTaskCompleted(taskId))
            return;

        completeTask(taskId);
        setCelebrationType("stars");
        setShowStarPopup(true);
    }, [completeTask, isTaskCompleted]);

    const getGreeting = () => {
        const hour = new Date().getHours();

        if (hour < 12)
            return "早上好";

        if (hour < 18)
            return "下午好";

        return "晚上好";
    };

    return (
        <div className="px-4 pt-6 pb-4">
            <CelebrationEffect
                active={!!celebrationType}
                type={celebrationType || "stars"}
                onComplete={() => setCelebrationType(null)} />
            <StarPopup show={showStarPopup} count={1} onComplete={() => setShowStarPopup(false)} />
            <div className="mb-6 animate-slide-in-right">
                <h1 className="text-3xl font-bold text-gray-700">
                    {getGreeting()}下午好<!-- -->，王灿小朋友！ ☀️</h1>
                <p className="text-lg text-gray-400 mt-1">今天也要加油学习哦~
                                                </p>
            </div>
            <div className="flex items-center gap-4 mb-6">
                <div className="star-counter">
                    <span className="text-xl">⭐</span>
                    <span className="star-counter-number">{state.totalStars}</span>
                </div>
                <div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border-2 border-orange-200">
                    <span className="text-xl">🔥</span>
                    <span className="text-2xl font-bold text-orange-500">{state.streakDays}</span>
                    <span className="text-sm text-orange-400">天连续</span>
                </div>
            </div>
            <div className="card-cute p-5 mb-6">
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-bold text-gray-600">📊 今日进度</h2>
                    <span className="text-lg font-bold text-sky-500">{completedCount}/{totalCount}</span>
                </div>
                <div className="progress-cute">
                    <div
                        className="progress-cute-bar"
                        style={{
                            width: `${progress}%`
                        }} />
                </div>
                {allDone && <p
                    className="text-center text-amber-500 font-bold mt-3 animate-bounce-in text-lg">🎉 今日任务全部完成！太棒了！
                                                  </p>}
            </div>
            <h2 className="text-xl font-bold text-gray-600 mb-4">📋 今日任务</h2>
            <div className="grid gap-4 mb-6">
                {todayTasks.map(task => {
                    const done = isTaskCompleted(task.id);

                    return (
                        <button
                            key={task.id}
                            onClick={() => handleCompleteTask(task.id)}
                            className={`
                card-cute-hover p-5 text-left flex items-center gap-4 w-full
                ${done ? "opacity-70" : ""}
              `}
                            disabled={done}>
                            <span className="text-4xl">{task.emoji}</span>
                            <div className="flex-1">
                                <h3
                                    className={`text-xl font-bold ${done ? "line-through text-gray-400" : "text-gray-700"}`}>
                                    {task.label}
                                </h3>
                                <p className="text-base text-gray-400 mt-1">{task.desc}</p>
                            </div>
                            <div
                                className={`
                w-12 h-12 rounded-full flex items-center justify-center text-2xl
                transition-all duration-300
                ${done ? "bg-emerald-100 scale-110" : "bg-gray-100 border-2 border-dashed border-gray-300"}
              `}>
                                {done ? "✅" : ""}
                            </div>
                        </button>
                    );
                })}
            </div>
            <h2 className="text-xl font-bold text-gray-600 mb-4">🚀 快捷入口</h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
                <button
                    onClick={() => onNavigate("chinese")}
                    className="card-cute-hover p-4 text-center flex flex-col items-center gap-2">
                    <span className="text-4xl">📖</span>
                    <span className="text-base font-bold text-gray-600">语文复习</span>
                </button>
                <button
                    onClick={() => onNavigate("math")}
                    className="card-cute-hover p-4 text-center flex flex-col items-center gap-2">
                    <span className="text-4xl">🔢</span>
                    <span className="text-base font-bold text-gray-600">数学练习</span>
                </button>
                <button
                    onClick={() => onNavigate("profile")}
                    className="card-cute-hover p-4 text-center flex flex-col items-center gap-2">
                    <span className="text-4xl">🏆</span>
                    <span className="text-base font-bold text-gray-600">我的成就</span>
                </button>
            </div>
        </div>
    );
}