import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('jarvis');

export default function JarvisIndex() {
    return <ModulePlaceholder module={mod} />;
}

JarvisIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
