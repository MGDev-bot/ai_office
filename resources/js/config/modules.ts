import type { InertiaLinkProps } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    BookOpen,
    Bot,
    Brain,
    CalendarDays,
    CircleCheck,
    FolderKanban,
    Image,
    Kanban,
    KeyRound,
    Mail,
    MessagesSquare,
    Search,
    Settings,
    Sparkles,
    Target,
    Trophy,
    Users,
} from 'lucide-react';
import { home } from '@/routes';
import { index as access } from '@/routes/access';
import { index as approvals } from '@/routes/approvals';
import { index as brain } from '@/routes/brain';
import { index as chat } from '@/routes/chat';
import { index as content } from '@/routes/content';
import { index as creators } from '@/routes/creators';
import { index as emails } from '@/routes/emails';
import { index as goals } from '@/routes/goals';
import { index as graphics } from '@/routes/graphics';
import { index as playbook } from '@/routes/playbook';
import { index as posts } from '@/routes/posts';
import { index as projects } from '@/routes/projects';
import { index as proven } from '@/routes/proven';
import { index as research } from '@/routes/research';
import { index as settings } from '@/routes/settings';
import { index as team } from '@/routes/team';

export type ModuleKey =
    | 'jarvis'
    | 'projects'
    | 'brain'
    | 'goals'
    | 'chat'
    | 'team'
    | 'content'
    | 'proven'
    | 'research'
    | 'creators'
    | 'approvals'
    | 'posts'
    | 'emails'
    | 'graphics'
    | 'access'
    | 'playbook'
    | 'settings';

export type ModuleGroup = 'Command' | 'Content' | 'System';

export type WorkspaceModule = {
    key: ModuleKey;
    title: string;
    group: ModuleGroup;
    href: NonNullable<InertiaLinkProps['href']>;
    icon: LucideIcon;
    /** One line shown on the placeholder page. */
    description: string;
    /** BUILD_PLAN.md phase that builds this module. */
    phase: number;
};

/**
 * Single source of truth for the sidebar and module pages.
 * Order here is the order shown in the sidebar.
 */
export const modules: WorkspaceModule[] = [
    {
        key: 'jarvis',
        title: 'Jarvis',
        group: 'Command',
        href: home(),
        icon: Sparkles,
        description:
            'Your home base: live task queue, approvals waiting for you and a box to give Jarvis a task.',
        phase: 6,
    },
    {
        key: 'projects',
        title: 'Projects',
        group: 'Command',
        href: projects(),
        icon: FolderKanban,
        description:
            'Separate workspaces, each with its own brain, agents, tasks and integrations.',
        phase: 1,
    },
    {
        key: 'brain',
        title: 'Brain',
        group: 'Command',
        href: brain(),
        icon: Brain,
        description:
            'Working, episodic, semantic and procedural memory for this project, plus the shared brain.',
        phase: 4,
    },
    {
        key: 'goals',
        title: 'Goals',
        group: 'Command',
        href: goals(),
        icon: Target,
        description:
            'Goals broken into weekly tasks, plus recurring tasks on a schedule.',
        phase: 6,
    },
    {
        key: 'chat',
        title: 'AI Chat',
        group: 'Command',
        href: chat(),
        icon: MessagesSquare,
        description:
            'Talk to Claude with streaming replies; tool calls show up as chips.',
        phase: 2,
    },
    {
        key: 'team',
        title: 'AI Team',
        group: 'Command',
        href: team(),
        icon: Bot,
        description:
            'Agents with their own prompt, allowed tools and an on/off switch.',
        phase: 6,
    },
    {
        key: 'content',
        title: 'Content',
        group: 'Content',
        href: content(),
        icon: Kanban,
        description: 'A kanban board for content from idea to published.',
        phase: 8,
    },
    {
        key: 'proven',
        title: 'Proven',
        group: 'Content',
        href: proven(),
        icon: Trophy,
        description: 'Content and offers that have already worked, to reuse.',
        phase: 8,
    },
    {
        key: 'research',
        title: 'Research',
        group: 'Content',
        href: research(),
        icon: Search,
        description: 'Web research collected by the research agent.',
        phase: 8,
    },
    {
        key: 'creators',
        title: 'Creators',
        group: 'Content',
        href: creators(),
        icon: Users,
        description:
            'Creators and leads you follow, partner with or reach out to.',
        phase: 8,
    },
    {
        key: 'approvals',
        title: 'Approvals',
        group: 'Content',
        href: approvals(),
        icon: CircleCheck,
        description:
            'Drafts that need a human yes or no before anything is sent, published or paid for.',
        phase: 5,
    },
    {
        key: 'posts',
        title: 'Posts',
        group: 'Content',
        href: posts(),
        icon: CalendarDays,
        description: 'A calendar of scheduled social posts.',
        phase: 8,
    },
    {
        key: 'emails',
        title: 'Emails',
        group: 'Content',
        href: emails(),
        icon: Mail,
        description: 'Email sequences and one-off sends.',
        phase: 8,
    },
    {
        key: 'graphics',
        title: 'Graphics',
        group: 'Content',
        href: graphics(),
        icon: Image,
        description: 'Images and graphics made for posts and emails.',
        phase: 8,
    },
    {
        key: 'access',
        title: 'Access',
        group: 'System',
        href: access(),
        icon: KeyRound,
        description:
            'Integrations with encrypted credentials, team members and roles.',
        phase: 7,
    },
    {
        key: 'playbook',
        title: 'Playbook',
        group: 'System',
        href: playbook(),
        icon: BookOpen,
        description: 'The rules and know-how agents read before they act.',
        phase: 3,
    },
    {
        key: 'settings',
        title: 'Settings',
        group: 'System',
        href: settings(),
        icon: Settings,
        description:
            'Model choice, monthly budget and alerts, max agent steps and approval toggles.',
        phase: 9,
    },
];

export const moduleGroups: ModuleGroup[] = ['Command', 'Content', 'System'];

export function getModule(key: ModuleKey): WorkspaceModule {
    const found = modules.find((m) => m.key === key);

    if (!found) {
        throw new Error(`Unknown module: ${key}`);
    }

    return found;
}
