import { ChevronDown } from "lucide-react";
import { AVAILABLE_MODELS, type AvailableModel } from "@/lib/chat/types";
import { LogoutButton } from "@/components/auth/logout-button";
import { SidebarToggle } from "./conversation-sidebar";

type ChatHeaderProps = {
  model: AvailableModel;
  onModelChange: (model: AvailableModel) => void;
  onToggleSidebar: () => void;
};

export function ChatHeader({ model, onModelChange, onToggleSidebar }: ChatHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center border-b border-stone-200 px-4 md:px-7">
      <SidebarToggle onClick={onToggleSidebar} />
      <div className="relative ml-1 md:ml-0">
        <label className="sr-only" htmlFor="model">Choose model</label>
        <select
          id="model"
          value={model}
          onChange={(event) => onModelChange(event.target.value as AvailableModel)}
          className="appearance-none rounded-md bg-transparent py-2 pl-2 pr-8 text-sm font-semibold text-stone-800 outline-none hover:bg-stone-100 focus-visible:ring-2 focus-visible:ring-stone-800"
        >
          {AVAILABLE_MODELS.map((option) => <option value={option.id} key={option.id}>{option.label}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-stone-500" size={15} />
      </div>
      <div className="ml-auto"><LogoutButton /></div>
    </header>
  );
}
