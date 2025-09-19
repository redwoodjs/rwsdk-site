export const getGithubStars = async () => {
  try {
    const response = await fetch("https://api.github.com/repos/redwoodjs/sdk", {
      headers: {
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "RedwoodJS-Docs",
      },
      cf: {
        cacheTtl: 14400, // Cache for 4 hours
        cacheEverything: true,
      },
    });

    if (!response.ok) {
      console.error(
        `GitHub API error: ${response.status} ${response.statusText}`
      );
      return; // fallback to hardcoded value
    }

    const data = (await response.json()) as { stargazers_count: number };
    return data.stargazers_count;
  } catch (error) {
    console.error("Error fetching GitHub stars:", error);
    return; // fallback to hardcoded value
  }
};
