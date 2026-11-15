import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('projects');

export default function ProjectsIndex() {
    return <ModulePlaceholder module={mod} />;
}

ProjectsIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
