import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('access');

export default function AccessIndex() {
    return <ModulePlaceholder module={mod} />;
}

AccessIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
