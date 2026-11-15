import { Link } from '@inertiajs/react';
import { ChevronsUpDown } from 'lucide-react';
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { index as projects } from '@/routes/projects';

/**
 * Placeholder for the current-project switcher.
 * Phase 1 replaces this with the real session-backed project picker.
 */
export function ProjectSwitcher() {
    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton
                    size="lg"
                    asChild
                    tooltip={{ children: 'Switch project' }}
                    className="border border-sidebar-border bg-secondary"
                >
                    <Link href={projects()} aria-label="Switch project">
                        <span className="grid flex-1 text-left leading-tight">
                            <span className="text-[11px] text-muted-foreground">
                                Current project
                            </span>
                            <span className="truncate text-sm text-foreground">
                                No project selected
                            </span>
                        </span>
                        <ChevronsUpDown className="ml-auto size-4 text-muted-foreground" />
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}
