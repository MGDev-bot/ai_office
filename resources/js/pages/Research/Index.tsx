import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('research');

export default function ResearchIndex() {
    return <ModulePlaceholder module={mod} />;
}

ResearchIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
