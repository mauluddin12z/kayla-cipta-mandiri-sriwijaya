import { getProgramMetadata, ProgramDetails } from "@/components/ProgramDetails";
import { COMPETENCY_PROGRAMS } from "@/lib/programs";

const program = COMPETENCY_PROGRAMS.barista;

export const metadata = getProgramMetadata(program);

export default function BaristaPage() {
  return <ProgramDetails program={program} />;
}
