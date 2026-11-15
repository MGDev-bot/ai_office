import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('approvals');

export default function ApprovalsIndex() {
    return <ModulePlaceholder module={mod} />;
}

ApprovalsIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
