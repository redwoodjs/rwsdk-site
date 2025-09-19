import { Newsletter } from "../components/Newsletter";

const BlogLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      {children}
      <Newsletter />
    </div>
  );
};

export { BlogLayout };
