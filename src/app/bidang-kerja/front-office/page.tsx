import { getProgramMetadata, ProgramDetails } from "@/components/ProgramDetails";
import { COMPETENCY_PROGRAMS } from "@/lib/programs";

const program = COMPETENCY_PROGRAMS.frontOffice;

export const metadata = getProgramMetadata(program);

export default function FrontOfficePage() {
  return <ProgramDetails program={program} />;
}
