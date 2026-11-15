import { Head } from '@inertiajs/react';
import { Hourglass } from 'lucide-react';
import type { WorkspaceModule } from '@/config/modules';

type Props = {
    module: WorkspaceModule;
};

/**
 * Empty state for modules that are not built yet.
 * Each module page swaps this out in its BUILD_PLAN phase.
 */
export default function ModulePlaceholder({ module: mod }: Props) {
    return (
        <>
            <Head title={mod.title} />
            <div className="flex flex-1 flex-col gap-8 p-6 md:px-10 md:py-8">
                <header className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-tile text-tile-foreground">
                        <mod.icon className="size-5" aria-hidden="true" />
                    </span>
                    <h1 className="font-display text-3xl font-semibold tracking-tight">
                        {mod.title}
                    </h1>
                </header>

                <section className="flex max-w-2xl flex-col gap-4 rounded-2xl border border-border bg-card p-6">
                    <p className="text-base text-foreground/90">
                        {mod.description}
                    </p>
                    <p className="inline-flex items-center gap-2 self-start rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                        <Hourglass className="size-3.5" aria-hidden="true" />
                        Coming in Phase {mod.phase}
                    </p>
                </section>
            </div>
        </>
    );
}
