"use client";

import { Icon } from "@/app/layouts/components/Icon";
import { cn } from "@/app/lib/utils";
import { useState } from "react";

const CopyCode = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(children?.toString() ?? "");
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  return (
    <div
      className={cn(
        "font-mono border-2 border-yellow-mid h-[70px] px-3 flex items-center font-bold text-active gap-3",
        className
      )}
    >
      <span className="text-secondary">
        <Icon id="chevron-right" />
      </span>
      <div className="flex-1 whitespace-nowrap overflow-hidden text-ellipsis">
        {children}
      </div>
      <button onClick={handleCopy} className="text-secondary">
        <Icon id={isCopied ? "clipboard-check" : "clipboard"} />
      </button>
    </div>
  );
};

export { CopyCode };
