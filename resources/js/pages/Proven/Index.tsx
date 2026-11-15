import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('proven');

export default function ProvenIndex() {
    return <ModulePlaceholder module={mod} />;
}

ProvenIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
