import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('chat');

export default function AiChatIndex() {
    return <ModulePlaceholder module={mod} />;
}

AiChatIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
