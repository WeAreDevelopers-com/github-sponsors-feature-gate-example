/**
 * API route that exposes sponsor status to the frontend
 * 
 * Adapt this to your framework (Express, Next.js, etc.)
 */

const { checkIfSponsor } = require('./check-sponsor');

const FOUNDER_USERNAME = 'YOUR_GITHUB_USERNAME';

async function getSponsorStatus(req, res) {
  try {
    // Get the GitHub token from your auth system
    const githubToken = req.session?.githubToken || req.user?.githubToken;
    
    if (!githubToken) {
      return res.status(401).json({ 
        error: 'Not authenticated' 
      });
    }

    const isSponsor = await checkIfSponsor(githubToken, FOUNDER_USERNAME);

    res.json({ 
      isSponsor 
    });

  } catch (error) {
    console.error('Error getting sponsor status:', error);
    res.status(500).json({ 
      error: 'Failed to check sponsor status' 
    });
  }
}

// Express.js example:
// app.get('/api/github/sponsor-status', getSponsorStatus);

// Next.js API route example (pages/api/github/sponsor-status.js):
// export default async function handler(req, res) {
//   await getSponsorStatus(req, res);
// }

module.exports = { getSponsorStatus };
