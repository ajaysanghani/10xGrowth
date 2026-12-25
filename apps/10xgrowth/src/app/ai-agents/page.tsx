import AiAgents from "@/views/AiAgents";
import { agentsMeta } from "@/content/agents";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(agentsMeta);

export default function Page() {
  return <AiAgents />;
}
