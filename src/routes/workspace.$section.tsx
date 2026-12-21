import { createFileRoute, notFound } from '@tanstack/react-router';
import { Workspace } from '@/components/iot/workspace';
import { pageMeta, sections, slug } from '@/lib/iot';
export const Route=createFileRoute('/workspace/$section')({beforeLoad:({params})=>{if(![...sections.map(slug),'chat'].includes(params.section))throw notFound();},head:({params})=>pageMeta(sections.find(s=>slug(s)===params.section)??'AI copilot','A clearly labeled IoTPilot AI simulation workspace by Vintech Innovations.'),component:Page});
function Page(){const {section}=Route.useParams();return <Workspace section={section}/>;}