import React from "react";
import { cn } from "../lib/utils";

const Avatar = ({
  alt,
  className = "",
  src = "",
  size = 32,
}: {
  alt: string;
  className?: string;
  src?: string;
  size?: number;
}) => {
  return (
    <div
      className={cn("relative", className)}
      style={{ width: size, height: size }}
    >
      <img
        src={src ? src : "https://avatars.rwsdk.tools/amy@ahhacreative.com"}
        alt={alt}
        className="w-full h-full object-cover rounded-full"
      />
    </div>
  );
};

export { Avatar };
