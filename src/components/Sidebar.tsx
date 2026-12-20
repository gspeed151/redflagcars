import { MONEY } from "@/lib/site";
import { AdSlot } from "./AdSlot";
import { ToolsBox } from "./ToolsBox";

/** Right-hand column: tools box plus a sticky ad on wide screens. */
export function Sidebar() {
  return (
    <div className="space-y-4 lg:sticky lg:top-4 lg:self-start">
      <ToolsBox />
      <AdSlot slot={MONEY.adSlotSidebar} className="hidden lg:block" />
    </div>
  );
}
