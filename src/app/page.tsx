import { loadSkills } from "@/lib/data";
import Explorer from "@/components/Explorer";

export const dynamic = "force-static";

export default function HomePage() {
  const data = loadSkills();
  return <Explorer data={data} />;
}
