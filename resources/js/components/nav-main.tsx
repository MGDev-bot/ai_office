import { Link } from '@inertiajs/react';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { ModuleKey, WorkspaceModule } from '@/config/modules';
import { useCurrentUrl } from '@/hooks/use-current-url';

type Props = {
    label: string;
    items: WorkspaceModule[];
    /** Optional badge per module, e.g. pending approvals (wired up in Phase 5). */
    badges?: Partial<Record<ModuleKey, string | number>>;
};

export function NavMain({ label, items, badges = {} }: Props) {
    const { isCurrentUrl, isCurrentOrParentUrl } = useCurrentUrl();

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel className="text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                {label}
            </SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item) => {
                    // Jarvis lives at "/", so only an exact match counts.
                    const isActive =
                        item.key === 'jarvis'
                            ? isCurrentUrl(item.href)
                            : isCurrentOrParentUrl(item.href);
                    const badge = badges[item.key];

                    return (
                        <SidebarMenuItem key={item.key}>
                            <SidebarMenuButton
                                asChild
                                isActive={isActive}
                                tooltip={{ children: item.title }}
                                className="h-10 border border-transparent data-[active=true]:border-sidebar-border"
                            >
                                <Link href={item.href} prefetch>
                                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-tile text-tile-foreground">
                                        <item.icon className="size-3.5" />
                                    </span>
                                    <span>{item.title}</span>
                                </Link>
                            </SidebarMenuButton>
                            {badge !== undefined && (
                                <SidebarMenuBadge className="top-2.5 rounded-full bg-badge px-2 text-[11px] text-badge-foreground">
                                    {badge}
                                </SidebarMenuBadge>
                            )}
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}
