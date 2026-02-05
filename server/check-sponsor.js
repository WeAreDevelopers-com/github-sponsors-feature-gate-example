/**
 * Checks if a user sponsors your GitHub account
 */

async function checkIfSponsor(githubToken, founderUsername) {
  const GITHUB_GRAPHQL_URL = 'https://api.github.com/graphql';
  
  const query = `
    query {
      viewer {
        login
        sponsorshipsAsSponsor(first: 100) {
          nodes {
            sponsorable {
              ... on User { login }
              ... on Organization { login }
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch(GITHUB_GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${githubToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    });

    const data = await response.json();

    // Example API response:
    // {
    //   "data": {
    //     "viewer": {
    //       "login": "sponsor-username",
    //       "sponsorshipsAsSponsor": {
    //         "nodes": [
    //           { "sponsorable": { "login": "alice-dev" } },
    //           { "sponsorable": { "login": "your-github-username" } }
    //         ]
    //       }
    //     }
    //   }
    // }

    if (data.errors) {
      console.error('GitHub API error:', data.errors);
      return false;
    }

    const sponsorships = data.data?.viewer?.sponsorshipsAsSponsor?.nodes || [];

    // Check if your account is in the list
    for (const sponsorship of sponsorships) {
      const sponsoredAccount = sponsorship.sponsorable?.login;
      if (sponsoredAccount === founderUsername) {
        return true;
      }
    }

    return false;

  } catch (error) {
    console.error('Error checking sponsor status:', error);
    return false;
  }
}

module.exports = { checkIfSponsor };
