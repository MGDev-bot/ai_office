import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('team');

export default function AiTeamIndex() {
    return <ModulePlaceholder module={mod} />;
}

AiTeamIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
