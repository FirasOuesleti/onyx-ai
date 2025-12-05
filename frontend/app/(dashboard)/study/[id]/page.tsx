'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, BookOpen, Clock, FileText, HelpCircle, Layout, Video, Share2, Download, GraduationCap } from 'lucide-react';
import { useHistory } from '@/lib/history-context';
import { toast } from 'sonner';
import { clsx } from 'clsx';
import * as Tabs from '@radix-ui/react-tabs';

export default function StudyPackDetailsPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const { items } = useHistory();
    const [item, setItem] = useState<any>(null);

    useEffect(() => {
        // Find item in history
        const found = items.find(i => i.id === params.id);
        if (found) {
            setItem(found);
        } else {
            // If not found in local state (e.g. refresh), we might redirect or show 404
            // For demo, let's keep it simple
            toast.error('Study pack not found');
            router.push('/history');
        }
    }, [params.id, items, router]);

    if (!item) return null;

    // Mock content based on item metadata
    const summary = `
# ${item.title}

## Introduction
This is a comprehensive study guide for ${item.subject || 'your subject'}. 
This module covers the core concepts, historical context, and modern applications.

## Key Concepts
1. **Fundamentals**: Understanding the basic building blocks.
2. **Advanced Theory**: Deep dive into complex topic structures.
3. **Application**: Real-world use cases and examples.

## Summary
The course moves from basic principles to advanced implementation. Critical focus is placed on understanding the underlying patterns rather than just memorizing facts.
    `;

    const quizzes = [
        { q: "What is the primary function of this concept?", a: ["To optimize flow", "To reduce load", "To increase complexity"], correct: 0 },
        { q: "Which year was this introduced?", a: ["1995", "2005", "2015"], correct: 1 },
        { q: "Who is considered the father of this field?", a: ["Alan Turing", "John von Neumann", "Claude Shannon"], correct: 2 },
    ];

    const generateDownload = () => {
        const content = JSON.stringify({ item, summary, quizzes }, null, 2);
        const blob = new Blob([content], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${item.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success('Download started');
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <button
                    onClick={() => router.back()}
                    className="p-2 hover:bg-secondary rounded-lg transition-colors"
                >
                    <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold text-white">{item.title}</h1>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <BookOpen className="h-4 w-4" />
                            {item.subject}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            Generated on {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={generateDownload}
                        className="btn-secondary gap-2"
                    >
                        <Download className="h-4 w-4" />
                        Download
                    </button>
                    <button className="btn-primary gap-2">
                        <Share2 className="h-4 w-4" />
                        Share
                    </button>
                </div>
            </div>

            {/* Content Tabs */}
            <Tabs.Root defaultValue="summary" className="space-y-6">
                <Tabs.List className="flex gap-2 border-b border-border mb-6 overflow-x-auto">
                    <Tabs.Trigger value="summary" className="px-4 py-2 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary text-muted-foreground font-medium transition-all hover:text-white">
                        <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            Summary
                        </div>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="quizzes" className="px-4 py-2 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary text-muted-foreground font-medium transition-all hover:text-white">
                        <div className="flex items-center gap-2">
                            <HelpCircle className="h-4 w-4" />
                            Quizzes
                        </div>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="roadmap" className="px-4 py-2 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary text-muted-foreground font-medium transition-all hover:text-white">
                        <div className="flex items-center gap-2">
                            <Layout className="h-4 w-4" />
                            Roadmap
                        </div>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="videos" className="px-4 py-2 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary text-muted-foreground font-medium transition-all hover:text-white">
                        <div className="flex items-center gap-2">
                            <Video className="h-4 w-4" />
                            Videos
                        </div>
                    </Tabs.Trigger>
                </Tabs.List>

                <Tabs.Content value="summary" className="animate-in fade-in slide-in-from-bottom-2">
                    <div className="card prose prose-invert max-w-none">
                        <div className="whitespace-pre-wrap">{summary}</div>
                    </div>
                </Tabs.Content>

                <Tabs.Content value="quizzes" className="animate-in fade-in slide-in-from-bottom-2">
                    <div className="grid gap-4">
                        {quizzes.map((quiz, idx) => (
                            <div key={idx} className="card">
                                <h3 className="text-lg font-medium text-white mb-4">
                                    {idx + 1}. {quiz.q}
                                </h3>
                                <div className="space-y-2">
                                    {quiz.a.map((ans, aidx) => (
                                        <div
                                            key={aidx}
                                            className={clsx(
                                                "p-3 rounded-lg border border-border cursor-pointer hover:bg-secondary transition-colors",
                                                aidx === quiz.correct && "border-success/50 bg-success/10 hover:bg-success/20"
                                            )}
                                        >
                                            {ans}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </Tabs.Content>

                <Tabs.Content value="roadmap" className="animate-in fade-in slide-in-from-bottom-2">
                    <div className="card">
                        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                            {[1, 2, 3, 4].map((step) => (
                                <div key={step} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card group-[.is-active]:bg-primary text-muted-foreground group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                        <GraduationCap className="w-5 h-5" />
                                    </div>
                                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-card">
                                        <div className="flex items-center justify-between space-x-2 mb-1">
                                            <div className="font-bold text-white">Module {step}</div>
                                            <time className="font-caveat font-medium text-muted-foreground">Week {step}</time>
                                        </div>
                                        <div className="text-muted-foreground">Detailed learning objectives and milestones for this week of study.</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Tabs.Content>

                <Tabs.Content value="videos" className="animate-in fade-in slide-in-from-bottom-2">
                    <div className="grid md:grid-cols-2 gap-4">
                        {[1, 2, 3].map((v) => (
                            <div key={v} className="card group cursor-pointer hover:border-primary/50 transition-all">
                                <div className="aspect-video bg-black/50 rounded-lg mb-3 flex items-center justify-center group-hover:bg-black/70 transition-colors">
                                    <Video className="h-12 w-12 text-muted-foreground group-hover:text-primary transition-colors" />
                                </div>
                                <h3 className="font-medium text-white mb-1">Lecture Part {v}: Core Concepts</h3>
                                <p className="text-sm text-muted-foreground">Duration: 45:00</p>
                            </div>
                        ))}
                    </div>
                </Tabs.Content>
            </Tabs.Root>
        </div>
    );
}
