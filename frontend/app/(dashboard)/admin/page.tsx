'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import {
    Users,
    CreditCard,
    Settings,
    BarChart3,
    Shield,
    Search,
    MoreVertical,
    UserCog,
    Ban,
    Eye,
    TrendingUp,
    DollarSign,
    Package,
    AlertTriangle,
    Check,
    X,
    Edit,
    Save,
    UserCheck,
} from 'lucide-react';
import * as Tabs from '@radix-ui/react-tabs';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as Dialog from '@radix-ui/react-dialog';

// Sample data
const initialUsers = [
    {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'USER',
        plan: 'Student Pro',
        packsThisMonth: 8,
        status: 'active',
        createdAt: '2024-01-10',
    },
    {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'USER',
        plan: 'Power User',
        packsThisMonth: 32,
        status: 'active',
        createdAt: '2024-01-05',
    },
    {
        id: '3',
        name: 'Admin User',
        email: 'admin@onyx-ai.com',
        role: 'ADMIN',
        plan: 'Team',
        packsThisMonth: 0,
        status: 'active',
        createdAt: '2023-12-01',
    },
    {
        id: '4',
        name: 'Bob Wilson',
        email: 'bob@example.com',
        role: 'USER',
        plan: 'Free',
        packsThisMonth: 3,
        status: 'suspended',
        createdAt: '2024-01-15',
    },
];

const analytics = {
    totalUsers: 1247,
    activeUsers: 892,
    packsToday: 156,
    packsThisWeek: 1089,
    builderDocs: 423,
    errorRate: 2.3,
    mrr: 12450,
    subscriptions: {
        Free: 645,
        'Student Pro': 412,
        'Power User': 156,
        'Team / Faculty': 34,
    },
};

const initialPlans = [
    {
        id: '1',
        name: 'Free',
        price: 0,
        packsPerMonth: 3,
        maxUploadMB: 25,
        subscribers: 645,
    },
    {
        id: '2',
        name: 'Student Pro',
        price: 9,
        packsPerMonth: 15,
        maxUploadMB: 100,
        subscribers: 412,
    },
    {
        id: '3',
        name: 'Power User',
        price: 24,
        packsPerMonth: 50,
        maxUploadMB: 250,
        subscribers: 156,
    },
    {
        id: '4',
        name: 'Team / Faculty',
        price: 99,
        packsPerMonth: 999,
        maxUploadMB: 500,
        subscribers: 34,
    },
];

const initialFlags = [
    { name: 'Exams Search', enabled: true, description: 'Enable exam paper search feature' },
    { name: 'Projects Search', enabled: true, description: 'Enable project search feature' },
    { name: 'Advanced Builder', enabled: true, description: 'Enable advanced builder tools' },
    { name: 'Team Features', enabled: false, description: 'Enable team collaboration features' },
    { name: 'AI Roadmap', enabled: true, description: 'Enable AI-powered roadmap generation' },
    { name: 'Beta Features', enabled: false, description: 'Enable experimental beta features' },
];

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState('overview');
    const [userSearch, setUserSearch] = useState('');
    const [users, setUsers] = useState(initialUsers);
    const [plans, setPlans] = useState(initialPlans);
    const [featureFlags, setFeatureFlags] = useState(initialFlags);

    // Dialog states
    const [editPlanOpen, setEditPlanOpen] = useState(false);
    const [editingPlan, setEditingPlan] = useState<typeof initialPlans[0] | null>(null);
    const [viewUserOpen, setViewUserOpen] = useState(false);
    const [viewingUser, setViewingUser] = useState<typeof initialUsers[0] | null>(null);

    const filteredUsers = users.filter(
        (user) =>
            user.name.toLowerCase().includes(userSearch.toLowerCase()) ||
            user.email.toLowerCase().includes(userSearch.toLowerCase())
    );

    // User actions
    const handleViewUser = (user: typeof initialUsers[0]) => {
        setViewingUser(user);
        setViewUserOpen(true);
    };

    const handleChangeRole = (userId: string) => {
        setUsers(users.map(user => {
            if (user.id === userId) {
                const newRole = user.role === 'USER' ? 'ADMIN' : 'USER';
                toast.success(`Changed ${user.name}'s role to ${newRole}`);
                return { ...user, role: newRole };
            }
            return user;
        }));
    };

    const handleSuspendUser = (userId: string) => {
        setUsers(users.map(user => {
            if (user.id === userId) {
                const newStatus = user.status === 'active' ? 'suspended' : 'active';
                toast.success(`${user.name} has been ${newStatus === 'suspended' ? 'suspended' : 'reactivated'}`);
                return { ...user, status: newStatus };
            }
            return user;
        }));
    };

    // Plan actions
    const handleEditPlan = (plan: typeof initialPlans[0]) => {
        setEditingPlan({ ...plan });
        setEditPlanOpen(true);
    };

    const handleSavePlan = () => {
        if (editingPlan) {
            setPlans(plans.map(p => p.id === editingPlan.id ? editingPlan : p));
            toast.success(`Plan "${editingPlan.name}" updated successfully`);
            setEditPlanOpen(false);
            setEditingPlan(null);
        }
    };

    // Feature flag actions
    const handleToggleFlag = (flagName: string) => {
        setFeatureFlags(featureFlags.map(flag => {
            if (flag.name === flagName) {
                const newState = !flag.enabled;
                toast.success(`${flagName} ${newState ? 'enabled' : 'disabled'}`);
                return { ...flag, enabled: newState };
            }
            return flag;
        }));
    };

    return (
        <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-6 w-6 text-primary" />
                    <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
                </div>
                <p className="text-muted-foreground">
                    Manage users, subscriptions, and system settings.
                </p>
            </div>

            <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
                <Tabs.List className="flex gap-2 mb-6 border-b border-border pb-4">
                    {[
                        { value: 'overview', label: 'Overview', icon: BarChart3 },
                        { value: 'users', label: 'Users', icon: Users },
                        { value: 'plans', label: 'Plans', icon: CreditCard },
                        { value: 'settings', label: 'Settings', icon: Settings },
                    ].map((tab) => (
                        <Tabs.Trigger
                            key={tab.value}
                            value={tab.value}
                            className={clsx(
                                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                                activeTab === tab.value
                                    ? 'bg-primary text-white'
                                    : 'text-muted-foreground hover:bg-secondary'
                            )}
                        >
                            <tab.icon className="h-4 w-4" />
                            {tab.label}
                        </Tabs.Trigger>
                    ))}
                </Tabs.List>

                {/* Overview Tab */}
                <Tabs.Content value="overview">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        <div className="card">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-muted-foreground">Total Users</span>
                                <Users className="h-4 w-4 text-primary" />
                            </div>
                            <div className="text-2xl font-bold text-white">
                                {analytics.totalUsers.toLocaleString()}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-success mt-1">
                                <TrendingUp className="h-3 w-3" />
                                +12% this month
                            </div>
                        </div>

                        <div className="card">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-muted-foreground">Active Users</span>
                                <BarChart3 className="h-4 w-4 text-accent-emerald" />
                            </div>
                            <div className="text-2xl font-bold text-white">
                                {analytics.activeUsers.toLocaleString()}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                                {((analytics.activeUsers / analytics.totalUsers) * 100).toFixed(1)}%
                                activation rate
                            </div>
                        </div>

                        <div className="card">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-muted-foreground">MRR</span>
                                <DollarSign className="h-4 w-4 text-accent-amber" />
                            </div>
                            <div className="text-2xl font-bold text-white">
                                ${analytics.mrr.toLocaleString()}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-success mt-1">
                                <TrendingUp className="h-3 w-3" />
                                +8.5% this month
                            </div>
                        </div>

                        <div className="card">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-muted-foreground">Packs Today</span>
                                <Package className="h-4 w-4 text-accent-purple" />
                            </div>
                            <div className="text-2xl font-bold text-white">
                                {analytics.packsToday}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                                {analytics.packsThisWeek} this week
                            </div>
                        </div>
                    </div>

                    {/* Subscriptions breakdown */}
                    <div className="card mb-8">
                        <h3 className="text-lg font-semibold text-white mb-4">
                            Subscriptions by Plan
                        </h3>
                        <div className="space-y-4">
                            {Object.entries(analytics.subscriptions).map(([plan, count]) => {
                                const total = Object.values(analytics.subscriptions).reduce(
                                    (a, b) => a + b,
                                    0
                                );
                                const percentage = (count / total) * 100;
                                return (
                                    <div key={plan}>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm font-medium">{plan}</span>
                                            <span className="text-sm text-muted-foreground">
                                                {count} ({percentage.toFixed(1)}%)
                                            </span>
                                        </div>
                                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-primary rounded-full transition-all"
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Error Rate Alert */}
                    {analytics.errorRate > 5 && (
                        <div className="p-4 rounded-xl bg-error/10 border border-error/20 flex items-center gap-3">
                            <AlertTriangle className="h-5 w-5 text-error" />
                            <div>
                                <div className="font-medium text-error">High Error Rate</div>
                                <div className="text-sm text-error/80">
                                    Current error rate is {analytics.errorRate}%. Check AI pipeline logs.
                                </div>
                            </div>
                        </div>
                    )}
                </Tabs.Content>

                {/* Users Tab */}
                <Tabs.Content value="users">
                    <div className="mb-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search users by name or email..."
                                value={userSearch}
                                onChange={(e) => setUserSearch(e.target.value)}
                                className="input pl-10"
                            />
                        </div>
                    </div>

                    <div className="card overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-secondary/50">
                                <tr>
                                    <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                                        User
                                    </th>
                                    <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                                        Role
                                    </th>
                                    <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                                        Plan
                                    </th>
                                    <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                                        Usage
                                    </th>
                                    <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                                        Status
                                    </th>
                                    <th className="text-right px-4 py-3 text-sm font-medium text-muted-foreground">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {filteredUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-secondary/30">
                                        <td className="px-4 py-3">
                                            <div className="font-medium text-white">{user.name}</div>
                                            <div className="text-sm text-muted-foreground">
                                                {user.email}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={clsx(
                                                    'badge',
                                                    user.role === 'ADMIN'
                                                        ? 'bg-primary/20 text-primary'
                                                        : 'bg-secondary text-muted-foreground'
                                                )}
                                            >
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-sm">{user.plan}</td>
                                        <td className="px-4 py-3 text-sm">
                                            {user.packsThisMonth} packs
                                        </td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={clsx(
                                                    'badge',
                                                    user.status === 'active'
                                                        ? 'bg-success/20 text-success'
                                                        : 'bg-error/20 text-error'
                                                )}
                                            >
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <DropdownMenu.Root>
                                                <DropdownMenu.Trigger asChild>
                                                    <button className="p-2 hover:bg-secondary rounded-lg">
                                                        <MoreVertical className="h-4 w-4" />
                                                    </button>
                                                </DropdownMenu.Trigger>
                                                <DropdownMenu.Portal>
                                                    <DropdownMenu.Content
                                                        className="min-w-[150px] rounded-xl border border-border bg-card p-1 shadow-lg z-50"
                                                        align="end"
                                                    >
                                                        <DropdownMenu.Item
                                                            onClick={() => handleViewUser(user)}
                                                            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-secondary outline-none"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                            View Details
                                                        </DropdownMenu.Item>
                                                        <DropdownMenu.Item
                                                            onClick={() => handleChangeRole(user.id)}
                                                            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-secondary outline-none"
                                                        >
                                                            <UserCog className="h-4 w-4" />
                                                            {user.role === 'USER' ? 'Make Admin' : 'Make User'}
                                                        </DropdownMenu.Item>
                                                        <DropdownMenu.Separator className="my-1 h-px bg-border" />
                                                        <DropdownMenu.Item
                                                            onClick={() => handleSuspendUser(user.id)}
                                                            className={clsx(
                                                                "flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer outline-none",
                                                                user.status === 'active'
                                                                    ? "hover:bg-error/10 text-error"
                                                                    : "hover:bg-success/10 text-success"
                                                            )}
                                                        >
                                                            {user.status === 'active' ? (
                                                                <>
                                                                    <Ban className="h-4 w-4" />
                                                                    Suspend User
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <UserCheck className="h-4 w-4" />
                                                                    Reactivate User
                                                                </>
                                                            )}
                                                        </DropdownMenu.Item>
                                                    </DropdownMenu.Content>
                                                </DropdownMenu.Portal>
                                            </DropdownMenu.Root>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Tabs.Content>

                {/* Plans Tab */}
                <Tabs.Content value="plans">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {plans.map((plan) => (
                            <div key={plan.id} className="card">
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    {plan.name}
                                </h3>
                                <div className="text-2xl font-bold text-primary mb-4">
                                    ${plan.price}
                                    <span className="text-sm font-normal text-muted-foreground">
                                        /mo
                                    </span>
                                </div>

                                <div className="space-y-2 text-sm mb-4">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Packs/month</span>
                                        <span>{plan.packsPerMonth}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Max upload</span>
                                        <span>{plan.maxUploadMB} MB</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Subscribers</span>
                                        <span className="text-primary">{plan.subscribers}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleEditPlan(plan)}
                                    className="btn-outline w-full text-sm gap-2"
                                >
                                    <Edit className="h-4 w-4" />
                                    Edit Plan
                                </button>
                            </div>
                        ))}
                    </div>
                </Tabs.Content>

                {/* Settings Tab */}
                <Tabs.Content value="settings">
                    <div className="card max-w-2xl">
                        <h3 className="text-lg font-semibold text-white mb-6">
                            Feature Flags
                        </h3>
                        <div className="space-y-4">
                            {featureFlags.map((flag) => (
                                <div
                                    key={flag.name}
                                    className="flex items-center justify-between p-4 rounded-lg border border-border"
                                >
                                    <div>
                                        <span className="font-medium">{flag.name}</span>
                                        <p className="text-sm text-muted-foreground">{flag.description}</p>
                                    </div>
                                    <button
                                        onClick={() => handleToggleFlag(flag.name)}
                                        className={clsx(
                                            'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                                            flag.enabled ? 'bg-primary' : 'bg-secondary'
                                        )}
                                    >
                                        <span
                                            className={clsx(
                                                'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                                                flag.enabled ? 'translate-x-6' : 'translate-x-1'
                                            )}
                                        />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </Tabs.Content>
            </Tabs.Root>

            {/* Edit Plan Dialog */}
            <Dialog.Root open={editPlanOpen} onOpenChange={setEditPlanOpen}>
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
                    <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-card border border-border rounded-2xl p-6 shadow-lg">
                        <Dialog.Title className="text-xl font-semibold text-white mb-4">
                            Edit Plan: {editingPlan?.name}
                        </Dialog.Title>
                        {editingPlan && (
                            <div className="space-y-4">
                                <div>
                                    <label className="label mb-2 block">Price ($/month)</label>
                                    <input
                                        type="number"
                                        value={editingPlan.price}
                                        onChange={(e) => setEditingPlan({ ...editingPlan, price: Number(e.target.value) })}
                                        className="input"
                                    />
                                </div>
                                <div>
                                    <label className="label mb-2 block">Packs per Month</label>
                                    <input
                                        type="number"
                                        value={editingPlan.packsPerMonth}
                                        onChange={(e) => setEditingPlan({ ...editingPlan, packsPerMonth: Number(e.target.value) })}
                                        className="input"
                                    />
                                </div>
                                <div>
                                    <label className="label mb-2 block">Max Upload (MB)</label>
                                    <input
                                        type="number"
                                        value={editingPlan.maxUploadMB}
                                        onChange={(e) => setEditingPlan({ ...editingPlan, maxUploadMB: Number(e.target.value) })}
                                        className="input"
                                    />
                                </div>
                                <div className="flex gap-3 pt-4">
                                    <Dialog.Close asChild>
                                        <button className="btn-secondary flex-1">Cancel</button>
                                    </Dialog.Close>
                                    <button onClick={handleSavePlan} className="btn-primary flex-1 gap-2">
                                        <Save className="h-4 w-4" />
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        )}
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>

            {/* View User Dialog */}
            <Dialog.Root open={viewUserOpen} onOpenChange={setViewUserOpen}>
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
                    <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-card border border-border rounded-2xl p-6 shadow-lg">
                        <Dialog.Title className="text-xl font-semibold text-white mb-4">
                            User Details
                        </Dialog.Title>
                        {viewingUser && (
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                                        <span className="text-2xl font-bold text-primary">
                                            {viewingUser.name.charAt(0)}
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">{viewingUser.name}</h3>
                                        <p className="text-muted-foreground">{viewingUser.email}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 p-4 bg-secondary/30 rounded-lg">
                                    <div>
                                        <div className="text-sm text-muted-foreground">Role</div>
                                        <div className="font-medium">{viewingUser.role}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground">Status</div>
                                        <div className={clsx(
                                            "font-medium",
                                            viewingUser.status === 'active' ? 'text-success' : 'text-error'
                                        )}>{viewingUser.status}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground">Plan</div>
                                        <div className="font-medium">{viewingUser.plan}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground">Packs This Month</div>
                                        <div className="font-medium">{viewingUser.packsThisMonth}</div>
                                    </div>
                                    <div className="col-span-2">
                                        <div className="text-sm text-muted-foreground">Member Since</div>
                                        <div className="font-medium">{viewingUser.createdAt}</div>
                                    </div>
                                </div>
                                <Dialog.Close asChild>
                                    <button className="btn-primary w-full">Close</button>
                                </Dialog.Close>
                            </div>
                        )}
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        </div>
    );
}
