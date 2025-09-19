import { cn } from "@/app/lib/utils";
import React from "react";

const ThreeDots = ({ className = "" }: { className?: string }) => {
  return (
    <div className={cn("flex gap-[6px] items-center", className)}>
      <div className="circle bg-primary size-2"></div>
      <div className="circle bg-primary size-2"></div>
      <div className="circle bg-primary size-2"></div>
    </div>
  );
};

export { ThreeDots };
