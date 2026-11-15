import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('playbook');

export default function PlaybookIndex() {
    return <ModulePlaceholder module={mod} />;
}

PlaybookIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
