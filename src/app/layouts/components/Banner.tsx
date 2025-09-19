import { cva, VariantProps } from "class-variance-authority";
import clsx from "clsx";

const BannerVariants = cva("w-full px-5 py-2 border-b-1 border-page-outline", {
  variants: {
    variant: {
      blue: "bg-blue-mid text-blue-text",
      yellow: "bg-yellow-mid text-yellow-text",
      green: "bg-green-mid text-green-text",
      pink: "bg-pink-mid text-pink-text",
      purple: "bg-purple-mid text-purple-text",
      orange: "bg-orange-mid text-orange-text",
      gray: "bg-neutral-mid text-neutral-text",
    },
  },
  defaultVariants: {
    variant: "blue",
  },
});

export type BannerVariantProps = VariantProps<typeof BannerVariants>;

const Banner = ({
  children,
  variant = "blue",
}: {
  children: React.ReactNode;
  variant?: BannerVariantProps["variant"];
}) => {
  return <div className={clsx(BannerVariants({ variant }))}>{children}</div>;
};

export { Banner };
