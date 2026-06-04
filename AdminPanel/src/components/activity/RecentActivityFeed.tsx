import { Bell } from "lucide-react";
import { ACTIVITY_EVENTS } from "@/lib/data/mock";

export function RecentActivityFeed() {
  return (
    <div className="rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-[#2a2a2a]">
        <Bell size={16} className="text-[#888]" />
        <span className="text-sm font-medium text-white">Recent Activity</span>
      </div>

      {/* Events */}
      <ul className="divide-y divide-[#222]">
        {ACTIVITY_EVENTS.map((event) => (
          <li key={event.id} className="px-5 py-3 hover:bg-[#1f1f1f] transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-white">{event.title}</p>
                {event.user && (
                  <p className="text-xs text-[#555] mt-0.5">{event.user}</p>
                )}
              </div>
              <span className="text-xs text-[#444] shrink-0 whitespace-nowrap">
                {event.timestamp}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
