import { getProgramMetadata, ProgramDetails } from "@/components/ProgramDetails";
import { COMPETENCY_PROGRAMS } from "@/lib/programs";

const program = COMPETENCY_PROGRAMS.housekeeping;

export const metadata = getProgramMetadata(program);

export default function HousekeepingPage() {
  return <ProgramDetails program={program} />;
}
