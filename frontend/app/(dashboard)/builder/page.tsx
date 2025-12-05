'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import {
    FileText,
    PenTool,
    Map,
    Briefcase,
    Download,
    Eye,
    Sparkles,
    ChevronRight,
    Loader2,
    CheckCircle2,
    User,
    GraduationCap,
    Briefcase as BriefcaseIcon,
    Code,
    Globe,
    Award,
    X,
    Copy,
    RefreshCw,
} from 'lucide-react';

const tools = [
    {
        id: 'cv',
        name: 'CV Builder',
        description: 'Create professional CVs',
        icon: FileText,
        color: 'text-primary',
    },
    {
        id: 'letter',
        name: 'Cover Letter',
        description: 'Generate tailored cover letters',
        icon: PenTool,
        color: 'text-accent-pink',
    },
    {
        id: 'outline',
        name: 'Project Outline',
        description: 'Create project proposals',
        icon: Briefcase,
        color: 'text-accent-amber',
    },
    {
        id: 'roadmap',
        name: 'Study Roadmap',
        description: 'Build learning paths',
        icon: Map,
        color: 'text-accent-emerald',
    },
];

const cvTemplates = [
    { id: 'student', name: 'Student', preview: '📄' },
    { id: 'junior', name: 'Junior Engineer', preview: '📋' },
    { id: 'research', name: 'Research', preview: '📑' },
];

// Mock generated content
const mockCV = `# John Doe
## Software Engineering Student

📧 john.doe@email.com | 📱 +1 234 567 890 | 📍 New York, NY
🔗 linkedin.com/in/johndoe | 💻 github.com/johndoe

---

## 🎓 Education

**Bachelor of Science in Computer Science**
*New York University* | 2021 - 2025
- GPA: 3.8/4.0
- Relevant Coursework: Data Structures, Algorithms, Web Development, Machine Learning

---

## 💼 Experience

**Software Engineering Intern**
*Tech Startup Inc.* | June 2024 - August 2024
- Developed REST APIs using Node.js and Express
- Implemented responsive UI components with React
- Collaborated with a team of 5 engineers using Agile methodology

**Teaching Assistant**
*NYU Computer Science Department* | Sep 2023 - May 2024
- Assisted 150+ students in introductory programming courses
- Conducted weekly office hours and graded assignments

---

## 🛠️ Skills

**Languages:** JavaScript, TypeScript, Python, Java, SQL
**Frameworks:** React, Next.js, Node.js, Express, Django
**Tools:** Git, Docker, AWS, PostgreSQL, MongoDB

---

## 🏆 Certifications

- AWS Certified Cloud Practitioner (2024)
- Meta Front-End Developer Certificate (2023)

---

## 🌐 Languages

- English (Native)
- Spanish (Intermediate)
- French (Basic)
`;

const mockCoverLetter = (position: string, company: string) => `Dear Hiring Manager,

I am writing to express my strong interest in the **${position}** position at **${company}**. As a passionate software engineering student with hands-on experience in modern web technologies, I am excited about the opportunity to contribute to your team.

During my internship at Tech Startup Inc., I developed REST APIs and implemented responsive UI components, which directly aligns with the requirements of this role. My experience working in an Agile environment has taught me the importance of collaboration, clear communication, and iterative development.

What excites me most about ${company} is your commitment to innovation and your impact on the industry. I am confident that my technical skills in JavaScript, React, and Node.js, combined with my eagerness to learn, would make me a valuable addition to your team.

I would welcome the opportunity to discuss how my background and enthusiasm can contribute to ${company}'s continued success. Thank you for considering my application.

Best regards,
John Doe
john.doe@email.com
+1 234 567 890
`;

const mockProjectOutline = (domain: string, subject: string, complexity: string) => `# Project Outline: ${subject}

## 📋 Project Overview

**Domain:** ${domain}
**Complexity Level:** ${complexity}
**Estimated Duration:** 8-12 weeks

---

## 🎯 Objectives

1. Develop a fully functional ${subject.toLowerCase()} application
2. Implement modern best practices and design patterns
3. Create comprehensive documentation
4. Deploy to a production environment

---

## 🏗️ Technical Architecture

### Frontend
- **Framework:** React with Next.js
- **Styling:** Tailwind CSS
- **State Management:** React Query + Zustand

### Backend
- **Runtime:** Node.js
- **Framework:** NestJS
- **Database:** PostgreSQL with Prisma ORM

### Infrastructure
- **Hosting:** Vercel (Frontend) + Railway (Backend)
- **CI/CD:** GitHub Actions
- **Monitoring:** Sentry for error tracking

---

## 📅 Project Timeline

### Phase 1: Planning & Design (Weeks 1-2)
- [ ] Requirements gathering
- [ ] System architecture design
- [ ] Database schema design
- [ ] UI/UX wireframes

### Phase 2: Core Development (Weeks 3-6)
- [ ] Backend API development
- [ ] Frontend component library
- [ ] Authentication system
- [ ] Core features implementation

### Phase 3: Integration & Testing (Weeks 7-9)
- [ ] Frontend-backend integration
- [ ] Unit and integration tests
- [ ] Performance optimization
- [ ] Security audit

### Phase 4: Deployment & Documentation (Weeks 10-12)
- [ ] Production deployment
- [ ] User documentation
- [ ] Technical documentation
- [ ] Final presentation

---

## 📚 Deliverables

1. Source code repository with documentation
2. Live deployed application
3. Technical documentation
4. User guide
5. Presentation slides
`;

const mockRoadmap = (goal: string, timeframe: string, level: string) => `# Learning Roadmap: ${goal}

## 🎯 Goal
**${goal}**

**Timeframe:** ${timeframe}
**Starting Level:** ${level}

---

## 📊 Progress Tracker

| Phase | Topics | Duration | Status |
|-------|--------|----------|--------|
| Phase 1 | Fundamentals | 2-3 weeks | ⏳ Not Started |
| Phase 2 | Core Concepts | 4-6 weeks | ⏳ Not Started |
| Phase 3 | Advanced Topics | 4-6 weeks | ⏳ Not Started |
| Phase 4 | Projects | Ongoing | ⏳ Not Started |

---

## 📚 Phase 1: Fundamentals (Weeks 1-3)

### Week 1-2: Core Basics
- [ ] Introduction to programming concepts
- [ ] Variables, data types, and operators
- [ ] Control flow (if/else, loops)
- [ ] Functions and scope

### Week 3: Development Environment
- [ ] Setting up your IDE
- [ ] Version control with Git
- [ ] Command line basics
- [ ] Package managers

---

## 🚀 Phase 2: Core Concepts (Weeks 4-9)

### Week 4-5: Data Structures
- [ ] Arrays and strings
- [ ] Objects and maps
- [ ] Sets and queues
- [ ] Basic algorithms

### Week 6-7: Web Fundamentals
- [ ] HTML5 structure
- [ ] CSS3 and responsive design
- [ ] JavaScript ES6+
- [ ] DOM manipulation

### Week 8-9: Frameworks
- [ ] React fundamentals
- [ ] Component-based architecture
- [ ] State management
- [ ] API integration

---

## 🎓 Phase 3: Advanced Topics (Weeks 10-15)

### Week 10-12: Backend Development
- [ ] Node.js and Express
- [ ] REST API design
- [ ] Database integration
- [ ] Authentication

### Week 13-15: Full Stack
- [ ] Next.js framework
- [ ] TypeScript
- [ ] Testing strategies
- [ ] Deployment

---

## 🛠️ Phase 4: Projects

### Beginner Project
Build a personal portfolio website

### Intermediate Project  
Create a full-stack task management app

### Advanced Project
Develop a real-time collaboration tool

---

## 📖 Recommended Resources

- **Documentation:** MDN Web Docs, React Docs
- **Courses:** freeCodeCamp, The Odin Project
- **Practice:** LeetCode, Codewars
- **Community:** Discord servers, Reddit

---

*Good luck on your learning journey! 🚀*
`;

export default function BuilderPage() {
    const [selectedTool, setSelectedTool] = useState('cv');
    const [selectedTemplate, setSelectedTemplate] = useState('student');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedContent, setGeneratedContent] = useState<string | null>(null);
    const [showPreview, setShowPreview] = useState(false);

    // CV Form
    const [cvForm, setCvForm] = useState({
        fullName: '',
        email: '',
        phone: '',
        location: '',
        linkedin: '',
        github: '',
        education: '',
        experience: '',
        skills: '',
        targetRole: '',
        atsOptimize: false,
    });

    // Cover Letter Form
    const [letterForm, setLetterForm] = useState({ position: '', company: '', description: '' });

    // Project Outline Form
    const [outlineForm, setOutlineForm] = useState({
        domain: '',
        subject: '',
        complexity: 'Intermediate',
        tools: '',
        constraints: ''
    });

    // Roadmap Form
    const [roadmapForm, setRoadmapForm] = useState({
        goal: '',
        timeframe: '3 months',
        hours: '10',
        level: 'Some Experience'
    });

    const handleGenerateCV = async () => {
        if (!cvForm.fullName || !cvForm.email) {
            toast.error('Please fill in at least your name and email');
            return;
        }

        setIsGenerating(true);
        toast.loading('Generating your CV with AI...', { id: 'generate' });

        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Generate personalized CV
        const personalizedCV = `# ${cvForm.fullName}
## ${cvForm.targetRole || 'Professional'}

📧 ${cvForm.email}${cvForm.phone ? ` | 📱 ${cvForm.phone}` : ''}${cvForm.location ? ` | 📍 ${cvForm.location}` : ''}
${cvForm.linkedin ? `🔗 ${cvForm.linkedin}` : ''}${cvForm.github ? ` | 💻 ${cvForm.github}` : ''}

---

## 🎓 Education

${cvForm.education || '*Add your education details in the form above*'}

---

## 💼 Experience

${cvForm.experience || '*Add your work experience in the form above*'}

---

## 🛠️ Skills

${cvForm.skills || '*Add your skills in the form above*'}

---

*Generated with Onyx AI CV Builder*
`;

        setGeneratedContent(personalizedCV);
        setShowPreview(true);
        toast.success('CV generated successfully!', { id: 'generate' });
        setIsGenerating(false);
    };

    const handleGenerateLetter = async () => {
        if (!letterForm.position || !letterForm.company) {
            toast.error('Please fill in the position and company');
            return;
        }

        setIsGenerating(true);
        toast.loading('Generating your cover letter...', { id: 'generate' });
        await new Promise((resolve) => setTimeout(resolve, 2000));

        setGeneratedContent(mockCoverLetter(letterForm.position, letterForm.company));
        setShowPreview(true);
        toast.success('Cover letter generated!', { id: 'generate' });
        setIsGenerating(false);
    };

    const handleGenerateOutline = async () => {
        if (!outlineForm.domain || !outlineForm.subject) {
            toast.error('Please fill in the domain and subject');
            return;
        }

        setIsGenerating(true);
        toast.loading('Generating project outline...', { id: 'generate' });
        await new Promise((resolve) => setTimeout(resolve, 2000));

        setGeneratedContent(mockProjectOutline(outlineForm.domain, outlineForm.subject, outlineForm.complexity));
        setShowPreview(true);
        toast.success('Project outline generated!', { id: 'generate' });
        setIsGenerating(false);
    };

    const handleGenerateRoadmap = async () => {
        if (!roadmapForm.goal) {
            toast.error('Please enter your learning goal');
            return;
        }

        setIsGenerating(true);
        toast.loading('Generating study roadmap...', { id: 'generate' });
        await new Promise((resolve) => setTimeout(resolve, 2000));

        setGeneratedContent(mockRoadmap(roadmapForm.goal, roadmapForm.timeframe, roadmapForm.level));
        setShowPreview(true);
        toast.success('Study roadmap generated!', { id: 'generate' });
        setIsGenerating(false);
    };

    const handleCopy = () => {
        if (generatedContent) {
            navigator.clipboard.writeText(generatedContent);
            toast.success('Copied to clipboard!');
        }
    };

    const handleExport = () => {
        if (!generatedContent) {
            toast.error('Please generate content first');
            return;
        }
        // Create blob and download
        const blob = new Blob([generatedContent], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${selectedTool}-${Date.now()}.md`;
        a.click();
        URL.revokeObjectURL(url);
        toast.success('Downloaded successfully!');
    };

    const handleRegenerate = () => {
        if (selectedTool === 'cv') handleGenerateCV();
        else if (selectedTool === 'letter') handleGenerateLetter();
        else if (selectedTool === 'outline') handleGenerateOutline();
        else if (selectedTool === 'roadmap') handleGenerateRoadmap();
    };

    return (
        <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-white mb-2">Builder</h1>
                <p className="text-muted-foreground">
                    Create professional documents powered by AI.
                </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
                {/* Left - Tool Selection */}
                <div className="lg:col-span-2 space-y-2">
                    {tools.map((tool) => (
                        <button
                            key={tool.id}
                            onClick={() => {
                                setSelectedTool(tool.id);
                                setGeneratedContent(null);
                                setShowPreview(false);
                            }}
                            className={clsx(
                                'w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left',
                                selectedTool === tool.id
                                    ? 'bg-primary/10 border border-primary/30'
                                    : 'hover:bg-secondary border border-transparent'
                            )}
                        >
                            <div
                                className={clsx(
                                    'w-9 h-9 rounded-lg flex items-center justify-center shrink-0',
                                    selectedTool === tool.id ? 'bg-primary/20' : 'bg-secondary'
                                )}
                            >
                                <tool.icon className={clsx('h-4 w-4', tool.color)} />
                            </div>
                            <div className="flex-1 min-w-0 hidden xl:block">
                                <div className="font-medium text-sm text-white">{tool.name}</div>
                                <div className="text-xs text-muted-foreground truncate">
                                    {tool.description}
                                </div>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Middle - Input Form */}
                <div className="lg:col-span-5">
                    {selectedTool === 'cv' && (
                        <div className="card">
                            <div className="card-header pb-4">
                                <h2 className="card-title flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-primary" />
                                    CV Builder
                                </h2>
                                <p className="card-description text-sm">
                                    Fill in your details to generate a professional CV
                                </p>
                            </div>

                            {/* Template Selection */}
                            <div className="mb-4">
                                <label className="label mb-2 block text-sm">Template</label>
                                <div className="flex gap-2">
                                    {cvTemplates.map((template) => (
                                        <button
                                            key={template.id}
                                            onClick={() => setSelectedTemplate(template.id)}
                                            className={clsx(
                                                'flex-1 p-3 rounded-lg border-2 transition-all text-center',
                                                selectedTemplate === template.id
                                                    ? 'border-primary bg-primary/5'
                                                    : 'border-border hover:border-primary/50'
                                            )}
                                        >
                                            <div className="text-2xl mb-1">{template.preview}</div>
                                            <div className="text-xs font-medium text-white">{template.name}</div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
                                {/* Personal Info */}
                                <div className="p-3 rounded-lg bg-secondary/30 space-y-3">
                                    <div className="flex items-center gap-2 text-sm font-medium text-white">
                                        <User className="h-4 w-4 text-primary" />
                                        Personal Information
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            value={cvForm.fullName}
                                            onChange={(e) => setCvForm({ ...cvForm, fullName: e.target.value })}
                                            placeholder="Full Name *"
                                            className="input text-sm"
                                        />
                                        <input
                                            type="email"
                                            value={cvForm.email}
                                            onChange={(e) => setCvForm({ ...cvForm, email: e.target.value })}
                                            placeholder="Email *"
                                            className="input text-sm"
                                        />
                                        <input
                                            type="tel"
                                            value={cvForm.phone}
                                            onChange={(e) => setCvForm({ ...cvForm, phone: e.target.value })}
                                            placeholder="Phone"
                                            className="input text-sm"
                                        />
                                        <input
                                            type="text"
                                            value={cvForm.location}
                                            onChange={(e) => setCvForm({ ...cvForm, location: e.target.value })}
                                            placeholder="Location"
                                            className="input text-sm"
                                        />
                                        <input
                                            type="text"
                                            value={cvForm.linkedin}
                                            onChange={(e) => setCvForm({ ...cvForm, linkedin: e.target.value })}
                                            placeholder="LinkedIn URL"
                                            className="input text-sm"
                                        />
                                        <input
                                            type="text"
                                            value={cvForm.github}
                                            onChange={(e) => setCvForm({ ...cvForm, github: e.target.value })}
                                            placeholder="GitHub URL"
                                            className="input text-sm"
                                        />
                                    </div>
                                </div>

                                {/* Education */}
                                <div className="p-3 rounded-lg bg-secondary/30 space-y-3">
                                    <div className="flex items-center gap-2 text-sm font-medium text-white">
                                        <GraduationCap className="h-4 w-4 text-accent-amber" />
                                        Education
                                    </div>
                                    <textarea
                                        value={cvForm.education}
                                        onChange={(e) => setCvForm({ ...cvForm, education: e.target.value })}
                                        placeholder="e.g., Bachelor of Science in Computer Science&#10;University of XYZ | 2021-2025&#10;GPA: 3.8/4.0"
                                        rows={3}
                                        className="input text-sm resize-none"
                                    />
                                </div>

                                {/* Experience */}
                                <div className="p-3 rounded-lg bg-secondary/30 space-y-3">
                                    <div className="flex items-center gap-2 text-sm font-medium text-white">
                                        <BriefcaseIcon className="h-4 w-4 text-accent-pink" />
                                        Work Experience
                                    </div>
                                    <textarea
                                        value={cvForm.experience}
                                        onChange={(e) => setCvForm({ ...cvForm, experience: e.target.value })}
                                        placeholder="e.g., Software Engineer Intern&#10;Tech Company | June 2024 - August 2024&#10;- Developed REST APIs using Node.js&#10;- Built React components"
                                        rows={4}
                                        className="input text-sm resize-none"
                                    />
                                </div>

                                {/* Skills */}
                                <div className="p-3 rounded-lg bg-secondary/30 space-y-3">
                                    <div className="flex items-center gap-2 text-sm font-medium text-white">
                                        <Code className="h-4 w-4 text-accent-emerald" />
                                        Skills
                                    </div>
                                    <textarea
                                        value={cvForm.skills}
                                        onChange={(e) => setCvForm({ ...cvForm, skills: e.target.value })}
                                        placeholder="e.g., JavaScript, TypeScript, React, Node.js, Python, SQL, Git, Docker"
                                        rows={2}
                                        className="input text-sm resize-none"
                                    />
                                </div>

                                {/* AI Enhancement */}
                                <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 space-y-3">
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        <Sparkles className="h-4 w-4 text-primary" />
                                        AI Enhancement
                                    </div>
                                    <input
                                        type="text"
                                        value={cvForm.targetRole}
                                        onChange={(e) => setCvForm({ ...cvForm, targetRole: e.target.value })}
                                        placeholder="Target Role (e.g., Software Engineer)"
                                        className="input text-sm"
                                    />
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={cvForm.atsOptimize}
                                            onChange={(e) => setCvForm({ ...cvForm, atsOptimize: e.target.checked })}
                                            className="h-4 w-4 rounded"
                                        />
                                        <span className="text-sm text-muted-foreground">
                                            Optimize for ATS (Applicant Tracking Systems)
                                        </span>
                                    </label>
                                </div>
                            </div>

                            {/* Generate Button */}
                            <div className="mt-4 pt-4 border-t border-border">
                                <button
                                    onClick={handleGenerateCV}
                                    disabled={isGenerating}
                                    className="btn-primary w-full gap-2"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="h-4 w-4" />
                                            Generate CV
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}

                    {selectedTool === 'letter' && (
                        <div className="card">
                            <div className="card-header pb-4">
                                <h2 className="card-title flex items-center gap-2">
                                    <PenTool className="h-5 w-5 text-accent-pink" />
                                    Cover Letter Assistant
                                </h2>
                                <p className="card-description text-sm">
                                    Generate a tailored cover letter for your application
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="label mb-2 block text-sm">Target Position *</label>
                                    <input
                                        type="text"
                                        value={letterForm.position}
                                        onChange={(e) => setLetterForm({ ...letterForm, position: e.target.value })}
                                        placeholder="e.g., Frontend Developer"
                                        className="input"
                                    />
                                </div>
                                <div>
                                    <label className="label mb-2 block text-sm">Company *</label>
                                    <input
                                        type="text"
                                        value={letterForm.company}
                                        onChange={(e) => setLetterForm({ ...letterForm, company: e.target.value })}
                                        placeholder="e.g., Google"
                                        className="input"
                                    />
                                </div>
                                <div>
                                    <label className="label mb-2 block text-sm">Job Description (optional)</label>
                                    <textarea
                                        rows={6}
                                        value={letterForm.description}
                                        onChange={(e) => setLetterForm({ ...letterForm, description: e.target.value })}
                                        placeholder="Paste the job description here for a more tailored letter..."
                                        className="input resize-none"
                                    />
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-border">
                                <button
                                    onClick={handleGenerateLetter}
                                    disabled={isGenerating}
                                    className="btn-primary w-full gap-2"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="h-4 w-4" />
                                            Generate Cover Letter
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}

                    {selectedTool === 'outline' && (
                        <div className="card">
                            <div className="card-header pb-4">
                                <h2 className="card-title flex items-center gap-2">
                                    <Briefcase className="h-5 w-5 text-accent-amber" />
                                    Project Outline Builder
                                </h2>
                                <p className="card-description text-sm">
                                    Create structured outlines for your projects
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="label mb-2 block text-sm">Domain *</label>
                                    <input
                                        type="text"
                                        value={outlineForm.domain}
                                        onChange={(e) => setOutlineForm({ ...outlineForm, domain: e.target.value })}
                                        placeholder="e.g., Web Development, Data Science, Mobile App"
                                        className="input"
                                    />
                                </div>
                                <div>
                                    <label className="label mb-2 block text-sm">Project Subject *</label>
                                    <input
                                        type="text"
                                        value={outlineForm.subject}
                                        onChange={(e) => setOutlineForm({ ...outlineForm, subject: e.target.value })}
                                        placeholder="e.g., E-commerce Platform, Task Manager, Portfolio"
                                        className="input"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="label mb-2 block text-sm">Complexity</label>
                                        <select
                                            value={outlineForm.complexity}
                                            onChange={(e) => setOutlineForm({ ...outlineForm, complexity: e.target.value })}
                                            className="input"
                                        >
                                            <option>Beginner</option>
                                            <option>Intermediate</option>
                                            <option>Advanced</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="label mb-2 block text-sm">Technologies</label>
                                        <input
                                            type="text"
                                            value={outlineForm.tools}
                                            onChange={(e) => setOutlineForm({ ...outlineForm, tools: e.target.value })}
                                            placeholder="e.g., React, Node.js"
                                            className="input"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="label mb-2 block text-sm">Constraints (optional)</label>
                                    <textarea
                                        rows={3}
                                        value={outlineForm.constraints}
                                        onChange={(e) => setOutlineForm({ ...outlineForm, constraints: e.target.value })}
                                        placeholder="Any specific requirements or limitations..."
                                        className="input resize-none"
                                    />
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-border">
                                <button
                                    onClick={handleGenerateOutline}
                                    disabled={isGenerating}
                                    className="btn-primary w-full gap-2"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="h-4 w-4" />
                                            Generate Outline
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}

                    {selectedTool === 'roadmap' && (
                        <div className="card">
                            <div className="card-header pb-4">
                                <h2 className="card-title flex items-center gap-2">
                                    <Map className="h-5 w-5 text-accent-emerald" />
                                    Study Roadmap Generator
                                </h2>
                                <p className="card-description text-sm">
                                    Create a personalized learning path
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="label mb-2 block text-sm">Learning Goal *</label>
                                    <input
                                        type="text"
                                        value={roadmapForm.goal}
                                        onChange={(e) => setRoadmapForm({ ...roadmapForm, goal: e.target.value })}
                                        placeholder="e.g., Become a Full-Stack Developer"
                                        className="input"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="label mb-2 block text-sm">Timeframe</label>
                                        <select
                                            value={roadmapForm.timeframe}
                                            onChange={(e) => setRoadmapForm({ ...roadmapForm, timeframe: e.target.value })}
                                            className="input"
                                        >
                                            <option>1 month</option>
                                            <option>3 months</option>
                                            <option>6 months</option>
                                            <option>1 year</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="label mb-2 block text-sm">Hours per week</label>
                                        <input
                                            type="number"
                                            value={roadmapForm.hours}
                                            onChange={(e) => setRoadmapForm({ ...roadmapForm, hours: e.target.value })}
                                            min={1}
                                            max={40}
                                            className="input"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="label mb-2 block text-sm">Current Level</label>
                                    <select
                                        value={roadmapForm.level}
                                        onChange={(e) => setRoadmapForm({ ...roadmapForm, level: e.target.value })}
                                        className="input"
                                    >
                                        <option>Complete Beginner</option>
                                        <option>Some Experience</option>
                                        <option>Intermediate</option>
                                    </select>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-border">
                                <button
                                    onClick={handleGenerateRoadmap}
                                    disabled={isGenerating}
                                    className="btn-primary w-full gap-2"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="h-4 w-4" />
                                            Generate Roadmap
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Right - Preview Panel */}
                <div className="lg:col-span-5">
                    <div className="card h-full flex flex-col">
                        <div className="card-header pb-4 flex flex-row items-center justify-between">
                            <div>
                                <h2 className="card-title flex items-center gap-2">
                                    <Eye className="h-5 w-5" />
                                    Preview
                                    {generatedContent && (
                                        <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-success/20 text-success flex items-center gap-1">
                                            <CheckCircle2 className="h-3 w-3" /> Ready
                                        </span>
                                    )}
                                </h2>
                            </div>
                            {generatedContent && (
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleRegenerate}
                                        disabled={isGenerating}
                                        className="p-2 rounded-lg hover:bg-secondary transition-colors"
                                        title="Regenerate"
                                    >
                                        <RefreshCw className={clsx("h-4 w-4", isGenerating && "animate-spin")} />
                                    </button>
                                    <button
                                        onClick={handleCopy}
                                        className="p-2 rounded-lg hover:bg-secondary transition-colors"
                                        title="Copy"
                                    >
                                        <Copy className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={handleExport}
                                        className="p-2 rounded-lg hover:bg-secondary transition-colors"
                                        title="Download"
                                    >
                                        <Download className="h-4 w-4" />
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="flex-1 overflow-auto">
                            {generatedContent ? (
                                <div className="prose prose-invert prose-sm max-w-none p-4 bg-secondary/20 rounded-lg min-h-[400px]">
                                    <pre className="whitespace-pre-wrap text-sm text-foreground font-sans leading-relaxed">
                                        {generatedContent}
                                    </pre>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-[400px] text-center p-8 bg-secondary/20 rounded-lg">
                                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                                        <Sparkles className="h-8 w-8 text-muted-foreground" />
                                    </div>
                                    <h3 className="text-lg font-medium text-white mb-2">
                                        No content generated yet
                                    </h3>
                                    <p className="text-muted-foreground text-sm max-w-xs">
                                        Fill in the form on the left and click "Generate" to create your document with AI
                                    </p>
                                </div>
                            )}
                        </div>

                        {generatedContent && (
                            <div className="pt-4 border-t border-border flex gap-2">
                                <button onClick={handleCopy} className="btn-secondary flex-1 gap-2">
                                    <Copy className="h-4 w-4" />
                                    Copy
                                </button>
                                <button onClick={handleExport} className="btn-primary flex-1 gap-2">
                                    <Download className="h-4 w-4" />
                                    Download
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
