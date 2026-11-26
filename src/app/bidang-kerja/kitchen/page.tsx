import { getProgramMetadata, ProgramDetails } from "@/components/ProgramDetails";
import { COMPETENCY_PROGRAMS } from "@/lib/programs";

const program = COMPETENCY_PROGRAMS.kitchen;

export const metadata = getProgramMetadata(program);

export default function KitchenPage() {
  return <ProgramDetails program={program} />;
}
