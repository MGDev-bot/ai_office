import ModulePlaceholder from '@/components/module-placeholder';
import { getModule } from '@/config/modules';

const mod = getModule('posts');

export default function PostsIndex() {
    return <ModulePlaceholder module={mod} />;
}

PostsIndex.layout = {
    breadcrumbs: [{ title: mod.title, href: mod.href }],
};
