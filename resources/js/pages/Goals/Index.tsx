import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('goals');

export default function GoalsIndex() {
    return <ModulePlaceholder module={mod} />;
}

GoalsIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
