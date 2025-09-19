import styles from "./styles.css?url";

const canonicalUrl = "https://rwsdk.com";

export const Document: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <html lang="en">
    <head>
      <link rel="stylesheet" href={styles} />
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>RedwoodSDK is a React framework for Cloudflare</title>
      <link rel="canonical" href={canonicalUrl} />
      <link rel="modulepreload" href="/src/client.tsx" />
      <meta
        name="description"
        content="RedwoodSDK is a React framework for Cloudflare that helps developers of all levels create full-stack applications with less code, less complexity, and more ownership."
      />
      <meta
        name="keywords"
        content="RedwoodSDK, RedwoodJS, React, TypeScript, Prisma, Tailwind CSS, RedwoodJS SDK, Cloudflare Development Platform, response lifecycle, webapps"
      />
      <meta name="author" content="RedwoodSDK" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="logo" type="image/svg+xml" href="/images/logo.svg" />
      {/* ogTags */}
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      {/* logo */}
      <meta property="og:logo" content="https://rwsdk.com/images/logo.svg" />
      {/* locale */}
      <meta property="og:locale" content="en_US" />
      {/* image */}
      {/* Search Engine */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <meta name="bingbot" content="index, follow" />
      <meta name="yandex" content="index, follow" />
      <meta name="sitemap" content="/sitemap.xml" />
      <meta name="author" content="RedwoodJS" />
      {/* Styles and Scripts */}
      {/* prismjs */}
      <script src="/prism/prism.js" />
      <link rel="stylesheet" href="/prism/prism.css" />
    </head>
    <body>
      <div id="root">{children}</div>
      <script>import("/src/client.tsx")</script>
      <script
        type="text/partytown"
        async
        src="https://scripts.simpleanalyticscdn.com/latest.js"
      ></script>
      <noscript>
        <img
          src="https://queue.simpleanalyticscdn.com/noscript.gif"
          alt=""
          referrerPolicy="no-referrer-when-downgrade"
        />
      </noscript>
    </body>
  </html>
);
