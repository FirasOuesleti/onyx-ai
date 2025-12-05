'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import {
    User, Mail, Phone, MapPin, Briefcase, GraduationCap,
    Globe, Camera, Save, Linkedin, Github, Twitter
} from 'lucide-react';

export default function ProfilePage() {
    const [profile, setProfile] = useState({
        name: 'Demo Student',
        email: 'demo@onyx-ai.com',
        phone: '+1 234 567 8900',
        location: 'San Francisco, CA',
        university: 'MIT',
        major: 'Computer Science',
        year: 'Senior',
        bio: 'Passionate about AI and machine learning. Currently working on my thesis about neural networks.',
        linkedin: 'linkedin.com/in/demo',
        github: 'github.com/demo',
        twitter: '@demo',
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        toast.success('Profile updated successfully!');
        setIsLoading(false);
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-2">Profile</h1>
            <p className="text-muted-foreground mb-8">Manage your personal information</p>

            <div className="grid gap-8">
                {/* Avatar Section */}
                <div className="card flex items-center gap-6">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center text-3xl font-bold text-white">
                            {profile.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-secondary/80">
                            <Camera className="w-4 h-4" />
                        </button>
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-white">{profile.name}</h2>
                        <p className="text-muted-foreground">{profile.email}</p>
                        <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-primary/20 text-primary">
                            Student Pro Plan
                        </span>
                    </div>
                </div>

                {/* Personal Info */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-white mb-4">Personal Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="label mb-2 block">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    value={profile.name}
                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                    className="input pl-10"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="label mb-2 block">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="email"
                                    value={profile.email}
                                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                    className="input pl-10"
                                    disabled
                                />
                            </div>
                        </div>
                        <div>
                            <label className="label mb-2 block">Phone</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="tel"
                                    value={profile.phone}
                                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                    className="input pl-10"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="label mb-2 block">Location</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    value={profile.location}
                                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                                    className="input pl-10"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Education */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-white mb-4">Education</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <label className="label mb-2 block">University</label>
                            <div className="relative">
                                <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    value={profile.university}
                                    onChange={(e) => setProfile({ ...profile, university: e.target.value })}
                                    className="input pl-10"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="label mb-2 block">Major</label>
                            <div className="relative">
                                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    value={profile.major}
                                    onChange={(e) => setProfile({ ...profile, major: e.target.value })}
                                    className="input pl-10"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="label mb-2 block">Year</label>
                            <select
                                value={profile.year}
                                onChange={(e) => setProfile({ ...profile, year: e.target.value })}
                                className="input"
                            >
                                <option>Freshman</option>
                                <option>Sophomore</option>
                                <option>Junior</option>
                                <option>Senior</option>
                                <option>Graduate</option>
                                <option>PhD</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Bio */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-white mb-4">Bio</h3>
                    <textarea
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                        rows={4}
                        className="input resize-none"
                        placeholder="Tell us about yourself..."
                    />
                </div>

                {/* Social Links */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-white mb-4">Social Links</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <label className="label mb-2 block">LinkedIn</label>
                            <div className="relative">
                                <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    value={profile.linkedin}
                                    onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
                                    className="input pl-10"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="label mb-2 block">GitHub</label>
                            <div className="relative">
                                <Github className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    value={profile.github}
                                    onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                                    className="input pl-10"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="label mb-2 block">Twitter</label>
                            <div className="relative">
                                <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    value={profile.twitter}
                                    onChange={(e) => setProfile({ ...profile, twitter: e.target.value })}
                                    className="input pl-10"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Save Button */}
                <button
                    onClick={handleSave}
                    disabled={isLoading}
                    className="btn-primary py-3 gap-2 w-full md:w-auto md:px-8"
                >
                    <Save className="h-4 w-4" />
                    {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </div>
    );
}
