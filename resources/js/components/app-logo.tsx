import { usePage } from '@inertiajs/react';

export default function AppLogo() {
    const { name } = usePage().props;

    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
                AI
            </div>
            <div className="ml-1 grid flex-1 text-left">
                <span className="truncate font-display text-lg leading-tight font-semibold">
                    {name}
                </span>
            </div>
        </>
    );
}
