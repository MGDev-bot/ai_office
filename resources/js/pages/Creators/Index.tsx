import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('creators');

export default function CreatorsIndex() {
    return <ModulePlaceholder module={mod} />;
}

CreatorsIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
