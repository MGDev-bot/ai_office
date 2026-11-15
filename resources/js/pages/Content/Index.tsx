import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('content');

export default function ContentIndex() {
    return <ModulePlaceholder module={mod} />;
}

ContentIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
