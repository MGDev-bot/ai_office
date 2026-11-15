import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('graphics');

export default function GraphicsIndex() {
    return <ModulePlaceholder module={mod} />;
}

GraphicsIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
