import { useState, useRef, useEffect } from "react";
import { ChevronDown, Calendar, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterDropdownProps {
  label: string;
  icon?: React.ReactNode;
  options: string[];
  selected: string;
  onChange: (value: string) => void;
}

export function FilterDropdown({ label, icon, options, selected, onChange }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative z-20">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "inline-flex items-center gap-2 rounded-xl border bg-card px-3 py-2 text-sm text-foreground transition-all",
          "hover:border-primary/50 hover:bg-secondary/40 shadow-[var(--shadow-soft)]",
          isOpen ? "border-primary/60 ring-2 ring-primary/10" : "border-border"
        )}
      >
        {icon && <span className="text-primary">{icon}</span>}
        <span className="font-medium">{selected || label}</span>
        <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-1.5 w-52 rounded-xl border border-border bg-card p-1 shadow-[var(--shadow-float)] animate-in fade-in slide-in-from-top-1 duration-150">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors",
                option === selected
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              {option}
              {option === selected && <Check className="h-4 w-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
