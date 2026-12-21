import { createFileRoute } from '@tanstack/react-router';
import { Overview } from '@/components/iot/overview';
import { pageMeta } from '@/lib/iot';
export const Route=createFileRoute('/')({head:()=>pageMeta('Workspace overview','Explore IoTPilot AI by Vintech Innovations: a safe simulation of a connected IoT workspace.'),component:Overview});