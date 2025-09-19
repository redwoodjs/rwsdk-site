import { Avatar } from "@/app/components/Avatar";
import Icon from "@/app/components/Icon";
import React from "react";

const SocialPost = ({
  name,
  company = "",
  title = "",
  publishDate = "",
  where = "",
  avatar = "",
  children,
  link = "",
}: {
  name: string;
  company?: string;
  title?: string;
  publishDate?: string;
  where?: "" | "x" | "twitter" | "discord";
  avatar?: string;
  children: React.ReactNode;
  link?: string;
}) => {
  return (
    <div className="relative p-4 social-post">
      <div>
        <div className="flex gap-3 mb-4 items-center">
          <Avatar alt={name} size={48} src={avatar} />
          <div>
            <strong className="font-base">{name}</strong>
            <br />
            {(company || title) && (
              <div className="text-sm">
                {title && title}
                {company && ` at ${company}`}
              </div>
            )}
          </div>
        </div>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-3 right-3 text-yellow-mid"
        >
          {(where === "x" || where === "twitter") && (
            <Icon id="twitter" size={32} />
          )}
          {where === "discord" && <Icon id="discord" size={32} />}
        </a>

        <div className="mb-5 font-medium text-active [&_p]:font-medium">
          {children}
        </div>

        <p className="text-xs font-mono">{publishDate}</p>
      </div>
    </div>
  );
};

export { SocialPost };
