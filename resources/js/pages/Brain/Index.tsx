import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('brain');

export default function BrainIndex() {
    return <ModulePlaceholder module={mod} />;
}

BrainIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
