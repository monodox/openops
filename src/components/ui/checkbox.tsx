"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => {
    const [checked, setChecked] = React.useState(false);

    return (
      <label htmlFor={id} className="flex items-center gap-2 cursor-pointer">
        <div className="relative">
          <input
            type="checkbox"
            id={id}
            ref={ref}
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="sr-only"
            {...props}
          />
          <div
            className={cn(
              "flex h-4 w-4 items-center justify-center rounded border transition-colors",
              checked
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-background",
              className
            )}
          >
            {checked && <Check className="h-3 w-3" />}
          </div>
        </div>
        {label && <span className="text-sm">{label}</span>}
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
