import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('emails');

export default function EmailsIndex() {
    return <ModulePlaceholder module={mod} />;
}

EmailsIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
