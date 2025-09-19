import { CONSTANTS } from "@/app/lib/constants";
import { Icon } from "./Icon";

const Footer = () => {
  return (
    <div
      className="border-t-1 border-page-outline md:grid md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_240px]
      [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-3
      [&_li]:font-bold
      [&_li>a]:text-[var(--var-flirt)] [&_li>a]:hover:text-primary [&_li>a]:hover:underline [&_li>a]:flex [&_li>a]:items-center [&_li>a]:gap-1
      "
    >
      <div className="py-10 px-7">
        <ul>
          <li>
            <a
              href={CONSTANTS.BRAND_AND_LOGOS}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Brand and Logos</span>
            </a>
          </li>
          <li>
            <a
              href={CONSTANTS.ALL_CONTRIBUTORS}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>All Contributors</span>
              <Icon id="external" className="fill-primary" size={16} />
            </a>
          </li>
          <li>
            <a
              href={CONSTANTS.CHANGELOG}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Changelog</span>
              <Icon id="external" className="fill-primary" size={16} />
            </a>
          </li>
        </ul>
      </div>

      <div className="py-10 px-7">
        <ul>
          <li>
            <a
              href={CONSTANTS.MACHINEN}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Machinen</span>
              <Icon id="external" className="fill-primary" size={16} />
            </a>
          </li>
          <li>
            <a
              href={CONSTANTS.SHAREWARE}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Shareware</span>
              <Icon id="external" className="fill-primary" size={16} />
            </a>
          </li>
          <li>
            <a
              href={CONSTANTS.REDWOODUI}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>RedwoodUI</span>
              <Icon id="external" className="fill-primary" size={16} />
            </a>
          </li>
        </ul>
      </div>

      <div className="py-10 px-7">
        <ul>
          <li>
            <a
              href={CONSTANTS.REDWOODSDK}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>RedwoodSDK</span>
              <Icon id="external" className="fill-primary" size={16} />
            </a>
          </li>
          <li>
            <a
              href={CONSTANTS.REDWOOD_GRAPHQL_DOCS}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>RedwoodGraphQL Docs</span>
              <Icon id="external" className="fill-primary" size={16} />
            </a>
          </li>
          <li>
            <a href={CONSTANTS.LEARN} target="_blank" rel="noopener noreferrer">
              <span>Learn RedwoodSDK Course</span>
              <Icon id="external" className="fill-primary" size={16} />
            </a>
          </li>
          <li>
            <a
              href={CONSTANTS.CLOUDFLARE_DOCS}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Cloudflare Docs</span>
              <Icon id="external" className="fill-primary" size={16} />
            </a>
          </li>
        </ul>
      </div>

      <div className="py-10 px-7">
        <ul>
          <li>
            <a
              href={CONSTANTS.GITHUB}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon id="github" className="fill-[var(--var-jaffa)]" size={24} />
              <span>GitHub</span>
            </a>
          </li>
          <li>
            <a
              href={CONSTANTS.BLUESKY}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon
                id="bluesky"
                className="fill-[var(--var-jaffa)]"
                size={24}
              />
              <span>BlueSky</span>
            </a>
          </li>
          <li>
            <a
              href={CONSTANTS.TWITTER}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon
                id="twitter"
                className="fill-[var(--var-jaffa)]"
                size={24}
              />
              <span>X</span>
            </a>
          </li>
          <li>
            <a
              href={CONSTANTS.YOUTUBE}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon
                id="youtube"
                className="fill-[var(--var-jaffa)]"
                size={24}
              />
              <span>YouTube</span>
            </a>
          </li>
          <li>
            <a
              href={CONSTANTS.DISCORD}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon
                id="discord"
                className="fill-[var(--var-jaffa)]"
                size={24}
              />
              <span>Discord</span>
            </a>
          </li>
        </ul>
      </div>

      <div className="border-t-1 border-page-outline col-span-4 flex flex-col md:flex-row md:justify-between md:items-center font-bold px-7 py-4 text-sm text-primary [&_a]:border-b-1 [&_a]:border-primary [&_a]:hover:border-current [&_a]:hover:text-headings">
        <div>
          Copyright &copy;{new Date().getFullYear()}.{" "}
          <a
            href={CONSTANTS.REDWOODJS}
            target="_blank"
            rel="noopener noreferrer"
          >
            RedwoodJS
          </a>
          . All Rights Reserved.
        </div>
        <div>
          <a href={CONSTANTS.LICENSE} target="_blank" rel="noopener noreferrer">
            MIT License
          </a>
        </div>
      </div>
    </div>
  );
};

export { Footer };
