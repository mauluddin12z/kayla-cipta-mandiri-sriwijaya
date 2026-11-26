import { getProgramMetadata, ProgramDetails } from "@/components/ProgramDetails";
import { COMPETENCY_PROGRAMS } from "@/lib/programs";

const program = COMPETENCY_PROGRAMS.foodAndBeverageService;

export const metadata = getProgramMetadata(program);

export default function FoodAndBeverageServicePage() {
  return <ProgramDetails program={program} />;
}
