import { LayoutProps } from "rwsdk/router";
import { Header } from "./components/Header";
// import { Banner } from "./components/Banner";
import { Footer } from "./components/Footer";

const BaseLayout = ({ children }: LayoutProps) => {
  return (
    <>
      {/* <Banner variant="yellow">peanut is left out.</Banner> */}
      <div className="p-10 bg-[url('/images/dotted-bg.png')] bg-repeat bg-fixed">
        <div className="border-page-outline border-1 bg-background rounded-lg">
          <div className="col-span-2 sticky top-0 z-[var(--z-header)]">
            <Header />
          </div>
          <main>
            {/* <Banner variant="green">peanut is left out.</Banner> */}
            <div>{children}</div>
          </main>
          <div>
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export { BaseLayout };
