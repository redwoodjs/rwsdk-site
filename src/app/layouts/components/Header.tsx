import { namedLink } from "@/app/shared/links";
import { CONSTANTS } from "@/app/lib/constants";
import { ThemeSelector } from "./ThemeSelector";
import { getGithubStars } from "@/app/lib/githubStars";
import { MobileNav } from "./MobileNav";

const Header = () => {
  return (
    <header className="border-b-1 border-page-outline bg-background rounded-t-md">
      <div className="flex justify-end md:hidden h-10">
        <MobileNav />
      </div>
      <nav className="hidden md:flex justify-between items-center">
        {/* left side */}
        <ul
          className="
            flex items-center font-tertiary font-bold text-sm text-primary
            [&>li]:px-6
            [&>li]:h-10
            [&>li]:center
            [&>li:first-of-type]:rounded-tl-sm
          "
        >
          <li className="bg-primary text-white">
            <a href={namedLink("home")}>Home</a>
          </li>
          <li>
            <a href={CONSTANTS.DOCS}>Docs</a>
          </li>
          <li>
            <a href={CONSTANTS.LEARN}>Learn</a>
          </li>
          {/* <li>
            <a href={namedLink("ethos")}>Ethos</a>
          </li> */}
          <li>
            <a href={namedLink("blog")}>Blog</a>
          </li>
        </ul>

        {/* right side */}
        <ul className="flex items-center gap-10 font-tertiary text-sm text-primary">
          {/* <li>
            <ThemeSelector />
          </li> */}
          <li>
            <a
              href={CONSTANTS.DISCORD}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <img src="/images/discord.svg" alt="Discord" />
              Discord
            </a>
          </li>
          <li>
            <a
              href={CONSTANTS.GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <img src="/images/github.svg" alt="GitHub" /> <span>GitHub</span>
              <div className="bg-primary text-[var(--var-sazerac)] rounded-tr-sm flex items-center gap-2 px-3 h-10">
                <img src="/images/star.svg" alt="Star" />
                {getGithubStars()}
              </div>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export { Header };
