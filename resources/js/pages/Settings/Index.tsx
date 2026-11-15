import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('settings');

export default function SettingsIndex() {
    return <ModulePlaceholder module={mod} />;
}

SettingsIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
