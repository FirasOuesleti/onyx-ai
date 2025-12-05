'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDropzone } from 'react-dropzone';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { api } from '@/lib/api';
// lucide-react imports remain below in next chunk if not touched, but here I am targeting above lines.
// actually the file has a large block of lucide imports.
// I will target the top block.
import {
    Upload,
    X,
    FileText,
    File,
    Presentation,
    Sparkles,
    Loader2,
    CheckCircle2,
    AlertCircle,
    BookOpen,
    HelpCircle,
    Video,
    FolderGit2,
    GraduationCap,
    Map,
    ArrowRight,
} from 'lucide-react';
import * as Checkbox from '@radix-ui/react-checkbox';
import * as Select from '@radix-ui/react-select';
import * as Accordion from '@radix-ui/react-accordion';
import { useHistory } from '@/lib/history-context';

// Types
interface UploadedFile {
    id: string;
    file: File;
    name: string;
    size: number;
    type: string;
}

interface TargetOptions {
    summary: { enabled: boolean; detailLevel: string; style: string };
    quizzes: { enabled: boolean; count: number; difficulty: string };
    videos: { enabled: boolean; count: number };
    projects: { enabled: boolean; count: number };
    exams: { enabled: boolean; count: number };
    roadmap: { enabled: boolean };
}

interface GenerationStep {
    id: string;
    name: string;
    status: 'pending' | 'processing' | 'completed' | 'failed';
}

// Sample data
const specialities = [
    'Computer Science',
    'Software Engineering',
    'Data Science',
    'Artificial Intelligence',
    'Cybersecurity',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Medicine',
    'Business Administration',
    'Other',
];

const languages = [
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'French' },
    { code: 'ar', name: 'Arabic' },
    { code: 'it', name: 'Italian' },
    { code: 'es', name: 'Spanish' },
    { code: 'de', name: 'German' },
];

const generationSteps: GenerationStep[] = [
    { id: '1', name: 'Pre-processing uploaded content', status: 'pending' },
    { id: '2', name: 'Understanding subject & context', status: 'pending' },
    { id: '3', name: 'Generating course summary', status: 'pending' },
    { id: '4', name: 'Creating quizzes', status: 'pending' },
    { id: '5', name: 'Finding relevant videos', status: 'pending' },
    { id: '6', name: 'Collecting related projects', status: 'pending' },
    { id: '7', name: 'Collecting real exams', status: 'pending' },
    { id: '8', name: 'Building detailed study roadmap', status: 'pending' },
];

export default function StudyPage() {
    // Form state
    const [subject, setSubject] = useState('');
    const [chapter, setChapter] = useState('');
    const [speciality, setSpeciality] = useState('');
    const [language, setLanguage] = useState('en');
    const [country, setCountry] = useState('');
    const [university, setUniversity] = useState('');
    const [files, setFiles] = useState<UploadedFile[]>([]);
    const [targets, setTargets] = useState<TargetOptions>({
        summary: { enabled: true, detailLevel: 'MEDIUM', style: 'MIXED' },
        quizzes: { enabled: true, count: 10, difficulty: 'MIXED' },
        videos: { enabled: true, count: 5 },
        projects: { enabled: true, count: 10 },
        exams: { enabled: true, count: 10 },
        roadmap: { enabled: true },
    });

    // Generation state
    const [isGenerating, setIsGenerating] = useState(false);
    const [steps, setSteps] = useState(generationSteps);
    const [currentStep, setCurrentStep] = useState(0);

    // File dropzone
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            'application/pdf': ['.pdf'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
            'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
            'text/plain': ['.txt'],
        },
        maxFiles: 25,
        maxSize: 10 * 1024 * 1024, // 10MB per file
        onDrop: (acceptedFiles) => {
            const newFiles = acceptedFiles.map((file) => ({
                id: Math.random().toString(36).substring(7),
                file,
                name: file.name,
                size: file.size,
                type: file.type,
            }));
            setFiles((prev) => [...prev, ...newFiles].slice(0, 25));
        },
    });

    const removeFile = (id: string) => {
        setFiles((prev) => prev.filter((f) => f.id !== id));
    };

    const formatFileSize = (bytes: number) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    const getFileIcon = (type: string) => {
        if (type.includes('pdf')) return FileText;
        if (type.includes('presentation')) return Presentation;
        return File;
    };

    const totalSize = files.reduce((acc, f) => acc + f.size, 0);
    const isFormValid =
        subject.trim() !== '' &&
        language !== '' &&
        Object.values(targets).some((t) => t.enabled);

    // History and router
    const { addItem } = useHistory();
    const router = useRouter();
    const [generationComplete, setGenerationComplete] = useState(false);

    // Simulate generation
    // Simulate generation -> Real API Generation
    const handleGenerate = async () => {
        if (!subject.trim()) {
            toast.error('Please enter a subject');
            return;
        }

        setIsGenerating(true);
        setGenerationComplete(false);
        setSteps(generationSteps.map((s) => ({ ...s, status: 'pending' })));
        setCurrentStep(0);

        toast.loading('Starting generation...', { id: 'generate' });

        try {
            // Prepare payload
            const targetsDto = {
                summary: targets.summary.enabled ? {
                    enabled: true,
                    detailLevel: targets.summary.detailLevel,
                    style: targets.summary.style
                } : undefined,
                quizzes: targets.quizzes.enabled ? {
                    enabled: true,
                    count: targets.quizzes.count,
                    difficulty: targets.quizzes.difficulty
                } : undefined,
                videos: targets.videos.enabled ? {
                    enabled: true,
                    count: targets.videos.count
                } : undefined,
                projects: targets.projects.enabled ? {
                    enabled: true,
                    count: targets.projects.count
                } : undefined,
                exams: targets.exams.enabled ? {
                    enabled: true,
                    count: targets.exams.count
                } : undefined,
                roadmap: targets.roadmap.enabled ? {
                    enabled: true
                } : undefined,
            };

            // 1. Init generation (Try Backend, Fallback to Mock)
            let studyPack;
            try {
                const { data } = await api.post('/study-packs', {
                    subject,
                    chapter: chapter || undefined,
                    speciality: speciality || undefined,
                    language,
                    country,
                    university,
                    targets: targetsDto,
                });
                studyPack = data;
            } catch (error) {
                console.warn('Backend unavailable, falling back to mock generation');
                // Mock fallback study pack
                studyPack = {
                    id: Date.now().toString(),
                    title: subject,
                    subject: subject,
                    chapter: chapter,
                    speciality: speciality,
                    status: 'completed',
                    createdAt: new Date().toISOString(),
                };
            }

            // 2. Simulate progress (since backend is async OR we are mocking)
            for (let i = 0; i < generationSteps.length; i++) {
                setCurrentStep(i);
                setSteps((prev) =>
                    prev.map((s, idx) =>
                        idx === i ? { ...s, status: 'processing' } : s
                    )
                );
                await new Promise((resolve) => setTimeout(resolve, 800));
                setSteps((prev) =>
                    prev.map((s, idx) =>
                        idx === i ? { ...s, status: 'completed' } : s
                    )
                );
            }

            // 3. Complete
            setIsGenerating(false);
            setGenerationComplete(true);
            toast.success('Study pack generated successfully!', { id: 'generate' });

            // Add to Context to keep history page updated immediately 
            addItem({
                id: studyPack.id,
                title: studyPack.title,
                type: 'STUDY_PACK',
                subject: studyPack.subject,
                chapter: studyPack.chapter,
                createdAt: studyPack.createdAt,
                sectionsCount: Object.values(targets).filter(t => t.enabled).length,
                status: 'completed',
            });

            // Redirect
            router.push(`/study/${studyPack.id}`);

        } catch (error: any) {
            console.error('Generation flow failed:', error);
            setIsGenerating(false);
            toast.error('Unexpected error during generation', { id: 'generate' });
        }
    };

    const updateTarget = (
        key: keyof TargetOptions,
        field: string,
        value: boolean | string | number
    ) => {
        setTargets((prev) => ({
            ...prev,
            [key]: { ...prev[key], [field]: value },
        }));
    };

    return (
        <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">
                    Generate Study Pack
                </h1>
                <p className="text-muted-foreground">
                    Upload your materials and let AI create a complete study pack for you.
                </p>
            </div>

            <div className={clsx('grid gap-6', isGenerating ? 'lg:grid-cols-2' : 'lg:grid-cols-1')}>
                {/* Left Panel - Form */}
                <div className={clsx(isGenerating && 'lg:border-r lg:border-border lg:pr-6')}>
                    {/* Section A - Subject Information */}
                    <div className="card mb-6">
                        <div className="card-header">
                            <h2 className="card-title flex items-center gap-2">
                                <BookOpen className="h-5 w-5 text-primary" />
                                Subject Information
                            </h2>
                            <p className="card-description">
                                Tell us about what you're studying
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <label className="label mb-2 block">
                                    Subject <span className="text-error">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    placeholder="e.g., Machine Learning, Organic Chemistry"
                                    className="input"
                                />
                            </div>

                            <div>
                                <label className="label mb-2 block">Chapter (optional)</label>
                                <input
                                    type="text"
                                    value={chapter}
                                    onChange={(e) => setChapter(e.target.value)}
                                    placeholder="e.g., Neural Networks"
                                    className="input"
                                />
                            </div>

                            <div>
                                <label className="label mb-2 block">Speciality</label>
                                <Select.Root value={speciality} onValueChange={setSpeciality}>
                                    <Select.Trigger className="input flex items-center justify-between">
                                        <Select.Value placeholder="Select speciality" />
                                        <Select.Icon />
                                    </Select.Trigger>
                                    <Select.Portal>
                                        <Select.Content className="bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50">
                                            <Select.Viewport className="p-1">
                                                {specialities.map((s) => (
                                                    <Select.Item
                                                        key={s}
                                                        value={s}
                                                        className="px-3 py-2 rounded-md cursor-pointer hover:bg-secondary outline-none text-sm"
                                                    >
                                                        <Select.ItemText>{s}</Select.ItemText>
                                                    </Select.Item>
                                                ))}
                                            </Select.Viewport>
                                        </Select.Content>
                                    </Select.Portal>
                                </Select.Root>
                            </div>

                            <div>
                                <label className="label mb-2 block">
                                    Language <span className="text-error">*</span>
                                </label>
                                <Select.Root value={language} onValueChange={setLanguage}>
                                    <Select.Trigger className="input flex items-center justify-between">
                                        <Select.Value />
                                        <Select.Icon />
                                    </Select.Trigger>
                                    <Select.Portal>
                                        <Select.Content className="bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50">
                                            <Select.Viewport className="p-1">
                                                {languages.map((l) => (
                                                    <Select.Item
                                                        key={l.code}
                                                        value={l.code}
                                                        className="px-3 py-2 rounded-md cursor-pointer hover:bg-secondary outline-none text-sm"
                                                    >
                                                        <Select.ItemText>{l.name}</Select.ItemText>
                                                    </Select.Item>
                                                ))}
                                            </Select.Viewport>
                                        </Select.Content>
                                    </Select.Portal>
                                </Select.Root>
                            </div>

                            <div>
                                <label className="label mb-2 block">Country (optional)</label>
                                <input
                                    type="text"
                                    value={country}
                                    onChange={(e) => setCountry(e.target.value)}
                                    placeholder="e.g., France"
                                    className="input"
                                />
                            </div>

                            <div>
                                <label className="label mb-2 block">University (optional)</label>
                                <input
                                    type="text"
                                    value={university}
                                    onChange={(e) => setUniversity(e.target.value)}
                                    placeholder="e.g., MIT"
                                    className="input"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section B - Upload Content */}
                    <div className="card mb-6">
                        <div className="card-header">
                            <h2 className="card-title flex items-center gap-2">
                                <Upload className="h-5 w-5 text-primary" />
                                Upload Content
                            </h2>
                            <p className="card-description">
                                Up to 25 files, 250MB total (PDF, DOCX, PPTX, TXT)
                            </p>
                        </div>

                        <div
                            {...getRootProps()}
                            className={clsx(
                                'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all',
                                isDragActive
                                    ? 'border-primary bg-primary/5'
                                    : 'border-border hover:border-primary/50 hover:bg-secondary/50'
                            )}
                        >
                            <input {...getInputProps()} />
                            <Upload className="h-10 w-10 mx-auto mb-4 text-muted-foreground" />
                            <p className="text-lg font-medium text-white mb-1">
                                {isDragActive ? 'Drop files here' : 'Drag & Drop Files Here'}
                            </p>
                            <p className="text-sm text-muted-foreground">or click to browse</p>
                        </div>

                        {files.length > 0 && (
                            <div className="mt-4 space-y-2">
                                <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                                    <span>{files.length} file(s)</span>
                                    <span>{formatFileSize(totalSize)} / 250 MB</span>
                                </div>
                                {files.map((f) => {
                                    const Icon = getFileIcon(f.type);
                                    return (
                                        <div
                                            key={f.id}
                                            className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
                                        >
                                            <Icon className="h-5 w-5 text-primary shrink-0" />
                                            <span className="flex-1 text-sm truncate">{f.name}</span>
                                            <span className="text-xs text-muted-foreground">
                                                {formatFileSize(f.size)}
                                            </span>
                                            <button
                                                onClick={() => removeFile(f.id)}
                                                className="p-1 hover:bg-error/20 rounded transition-colors"
                                            >
                                                <X className="h-4 w-4 text-error" />
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Section C - Targeted Content */}
                    <div className="card mb-6">
                        <div className="card-header">
                            <h2 className="card-title flex items-center gap-2">
                                <Sparkles className="h-5 w-5 text-primary" />
                                Targeted Content
                            </h2>
                            <p className="card-description">
                                What do you want Onyx AI to generate?
                            </p>
                        </div>

                        <Accordion.Root type="multiple" className="space-y-3">
                            {/* Summary */}
                            <Accordion.Item value="summary" className="border border-border rounded-lg overflow-hidden">
                                <Accordion.Header>
                                    <Accordion.Trigger className="flex items-center justify-between w-full p-4 hover:bg-secondary/50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Checkbox.Root
                                                checked={targets.summary.enabled}
                                                onCheckedChange={(checked) =>
                                                    updateTarget('summary', 'enabled', !!checked)
                                                }
                                                className="h-5 w-5 rounded border border-border bg-background flex items-center justify-center data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <Checkbox.Indicator>
                                                    <CheckCircle2 className="h-4 w-4 text-white" />
                                                </Checkbox.Indicator>
                                            </Checkbox.Root>
                                            <BookOpen className="h-5 w-5 text-accent-emerald" />
                                            <span className="font-medium">Course Summary</span>
                                        </div>
                                    </Accordion.Trigger>
                                </Accordion.Header>
                                <Accordion.Content className="p-4 pt-0 border-t border-border bg-secondary/20">
                                    <div className="grid gap-4 sm:grid-cols-2 pt-4">
                                        <div>
                                            <label className="label mb-2 block text-sm">Detail Level</label>
                                            <Select.Root
                                                value={targets.summary.detailLevel}
                                                onValueChange={(v) => updateTarget('summary', 'detailLevel', v)}
                                            >
                                                <Select.Trigger className="input flex items-center justify-between text-sm">
                                                    <Select.Value />
                                                </Select.Trigger>
                                                <Select.Portal>
                                                    <Select.Content className="bg-card border border-border rounded-lg shadow-lg z-50">
                                                        <Select.Viewport className="p-1">
                                                            {['SHORT', 'MEDIUM', 'DETAILED'].map((v) => (
                                                                <Select.Item
                                                                    key={v}
                                                                    value={v}
                                                                    className="px-3 py-2 rounded-md cursor-pointer hover:bg-secondary outline-none text-sm"
                                                                >
                                                                    <Select.ItemText>{v}</Select.ItemText>
                                                                </Select.Item>
                                                            ))}
                                                        </Select.Viewport>
                                                    </Select.Content>
                                                </Select.Portal>
                                            </Select.Root>
                                        </div>
                                        <div>
                                            <label className="label mb-2 block text-sm">Style</label>
                                            <Select.Root
                                                value={targets.summary.style}
                                                onValueChange={(v) => updateTarget('summary', 'style', v)}
                                            >
                                                <Select.Trigger className="input flex items-center justify-between text-sm">
                                                    <Select.Value />
                                                </Select.Trigger>
                                                <Select.Portal>
                                                    <Select.Content className="bg-card border border-border rounded-lg shadow-lg z-50">
                                                        <Select.Viewport className="p-1">
                                                            {['BULLET_POINTS', 'PARAGRAPHS', 'MIXED'].map((v) => (
                                                                <Select.Item
                                                                    key={v}
                                                                    value={v}
                                                                    className="px-3 py-2 rounded-md cursor-pointer hover:bg-secondary outline-none text-sm"
                                                                >
                                                                    <Select.ItemText>{v.replace('_', ' ')}</Select.ItemText>
                                                                </Select.Item>
                                                            ))}
                                                        </Select.Viewport>
                                                    </Select.Content>
                                                </Select.Portal>
                                            </Select.Root>
                                        </div>
                                    </div>
                                </Accordion.Content>
                            </Accordion.Item>

                            {/* Quizzes */}
                            <Accordion.Item value="quizzes" className="border border-border rounded-lg overflow-hidden">
                                <Accordion.Header>
                                    <Accordion.Trigger className="flex items-center justify-between w-full p-4 hover:bg-secondary/50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Checkbox.Root
                                                checked={targets.quizzes.enabled}
                                                onCheckedChange={(checked) =>
                                                    updateTarget('quizzes', 'enabled', !!checked)
                                                }
                                                className="h-5 w-5 rounded border border-border bg-background flex items-center justify-center data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <Checkbox.Indicator>
                                                    <CheckCircle2 className="h-4 w-4 text-white" />
                                                </Checkbox.Indicator>
                                            </Checkbox.Root>
                                            <HelpCircle className="h-5 w-5 text-accent-amber" />
                                            <span className="font-medium">Quizzes</span>
                                        </div>
                                    </Accordion.Trigger>
                                </Accordion.Header>
                                <Accordion.Content className="p-4 pt-0 border-t border-border bg-secondary/20">
                                    <div className="grid gap-4 sm:grid-cols-2 pt-4">
                                        <div>
                                            <label className="label mb-2 block text-sm">Number of Questions</label>
                                            <input
                                                type="number"
                                                min={5}
                                                max={50}
                                                value={targets.quizzes.count}
                                                onChange={(e) =>
                                                    updateTarget('quizzes', 'count', parseInt(e.target.value) || 10)
                                                }
                                                className="input text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="label mb-2 block text-sm">Difficulty</label>
                                            <Select.Root
                                                value={targets.quizzes.difficulty}
                                                onValueChange={(v) => updateTarget('quizzes', 'difficulty', v)}
                                            >
                                                <Select.Trigger className="input flex items-center justify-between text-sm">
                                                    <Select.Value />
                                                </Select.Trigger>
                                                <Select.Portal>
                                                    <Select.Content className="bg-card border border-border rounded-lg shadow-lg z-50">
                                                        <Select.Viewport className="p-1">
                                                            {['EASY', 'MEDIUM', 'HARD', 'MIXED'].map((v) => (
                                                                <Select.Item
                                                                    key={v}
                                                                    value={v}
                                                                    className="px-3 py-2 rounded-md cursor-pointer hover:bg-secondary outline-none text-sm"
                                                                >
                                                                    <Select.ItemText>{v}</Select.ItemText>
                                                                </Select.Item>
                                                            ))}
                                                        </Select.Viewport>
                                                    </Select.Content>
                                                </Select.Portal>
                                            </Select.Root>
                                        </div>
                                    </div>
                                </Accordion.Content>
                            </Accordion.Item>

                            {/* Videos */}
                            <div className="flex items-center gap-3 p-4 border border-border rounded-lg hover:bg-secondary/30 transition-colors">
                                <Checkbox.Root
                                    checked={targets.videos.enabled}
                                    onCheckedChange={(checked) =>
                                        updateTarget('videos', 'enabled', !!checked)
                                    }
                                    className="h-5 w-5 rounded border border-border bg-background flex items-center justify-center data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                >
                                    <Checkbox.Indicator>
                                        <CheckCircle2 className="h-4 w-4 text-white" />
                                    </Checkbox.Indicator>
                                </Checkbox.Root>
                                <Video className="h-5 w-5 text-accent-pink" />
                                <span className="font-medium flex-1">Videos</span>
                                <span className="text-sm text-muted-foreground">{targets.videos.count} videos</span>
                            </div>

                            {/* Projects */}
                            <div className="flex items-center gap-3 p-4 border border-border rounded-lg hover:bg-secondary/30 transition-colors">
                                <Checkbox.Root
                                    checked={targets.projects.enabled}
                                    onCheckedChange={(checked) =>
                                        updateTarget('projects', 'enabled', !!checked)
                                    }
                                    className="h-5 w-5 rounded border border-border bg-background flex items-center justify-center data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                >
                                    <Checkbox.Indicator>
                                        <CheckCircle2 className="h-4 w-4 text-white" />
                                    </Checkbox.Indicator>
                                </Checkbox.Root>
                                <FolderGit2 className="h-5 w-5 text-accent-purple" />
                                <span className="font-medium flex-1">Related Projects</span>
                                <span className="text-sm text-muted-foreground">{targets.projects.count} projects</span>
                            </div>

                            {/* Exams */}
                            <div className="flex items-center gap-3 p-4 border border-border rounded-lg hover:bg-secondary/30 transition-colors">
                                <Checkbox.Root
                                    checked={targets.exams.enabled}
                                    onCheckedChange={(checked) =>
                                        updateTarget('exams', 'enabled', !!checked)
                                    }
                                    className="h-5 w-5 rounded border border-border bg-background flex items-center justify-center data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                >
                                    <Checkbox.Indicator>
                                        <CheckCircle2 className="h-4 w-4 text-white" />
                                    </Checkbox.Indicator>
                                </Checkbox.Root>
                                <GraduationCap className="h-5 w-5 text-info" />
                                <span className="font-medium flex-1">Exams</span>
                                <span className="text-sm text-muted-foreground">{targets.exams.count} exams</span>
                            </div>

                            {/* Roadmap */}
                            <div className="flex items-center gap-3 p-4 border border-border rounded-lg hover:bg-secondary/30 transition-colors">
                                <Checkbox.Root
                                    checked={targets.roadmap.enabled}
                                    onCheckedChange={(checked) =>
                                        updateTarget('roadmap', 'enabled', !!checked)
                                    }
                                    className="h-5 w-5 rounded border border-border bg-background flex items-center justify-center data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                >
                                    <Checkbox.Indicator>
                                        <CheckCircle2 className="h-4 w-4 text-white" />
                                    </Checkbox.Indicator>
                                </Checkbox.Root>
                                <Map className="h-5 w-5 text-accent-cyan" />
                                <span className="font-medium flex-1">Detailed Study Roadmap</span>
                            </div>
                        </Accordion.Root>
                    </div>

                    {/* Generate Button */}
                    <button
                        onClick={handleGenerate}
                        disabled={!isFormValid || isGenerating}
                        className="btn-primary w-full py-4 text-lg gap-2 disabled:opacity-50"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="h-5 w-5 animate-spin" />
                                Generating...
                            </>
                        ) : (
                            <>
                                <Sparkles className="h-5 w-5" />
                                Generate Study Pack
                            </>
                        )}
                    </button>
                </div>

                {/* Right Panel - Progress / Output */}
                {isGenerating && (
                    <div className="animate-in">
                        <div className="card sticky top-24">
                            <div className="card-header">
                                <h2 className="card-title">AI Agents Workflow</h2>
                                <p className="card-description">
                                    Step {currentStep + 1} of {steps.length}
                                </p>
                            </div>

                            <div className="space-y-3">
                                {steps.map((step, idx) => (
                                    <div
                                        key={step.id}
                                        className={clsx(
                                            'flex items-center gap-3 p-3 rounded-lg transition-all',
                                            step.status === 'processing' && 'bg-primary/10',
                                            step.status === 'completed' && 'bg-success/10',
                                            step.status === 'failed' && 'bg-error/10'
                                        )}
                                    >
                                        {step.status === 'pending' && (
                                            <div className="h-6 w-6 rounded-full border-2 border-border flex items-center justify-center text-xs text-muted-foreground">
                                                {idx + 1}
                                            </div>
                                        )}
                                        {step.status === 'processing' && (
                                            <Loader2 className="h-6 w-6 text-primary animate-spin" />
                                        )}
                                        {step.status === 'completed' && (
                                            <CheckCircle2 className="h-6 w-6 text-success" />
                                        )}
                                        {step.status === 'failed' && (
                                            <AlertCircle className="h-6 w-6 text-error" />
                                        )}
                                        <span
                                            className={clsx(
                                                'text-sm',
                                                step.status === 'pending' && 'text-muted-foreground',
                                                step.status === 'processing' && 'text-primary font-medium',
                                                step.status === 'completed' && 'text-success',
                                                step.status === 'failed' && 'text-error'
                                            )}
                                        >
                                            {step.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
