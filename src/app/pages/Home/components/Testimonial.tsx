import { Avatar } from "@/app/components/Avatar";

const Testimonial = ({
  avatar = "",
  children,
}: {
  avatar?: string;
  children: React.ReactNode;
}) => {
  return (
    <section className="px-4 py-6">
      <hr className="plus" />
      <div className="py-7 font-display text-secondary text-3xl md:text-4xl lg:text-5xl leading-snug">
        <Avatar
          alt="avatar"
          src={avatar}
          size={104}
          className="float-left mr-4"
        />
        {children}
      </div>
      <hr className="plus" />
    </section>
  );
};

export { Testimonial };
