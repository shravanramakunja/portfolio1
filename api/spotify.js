// Vercel serverless function — fetches last played song from Last.fm.
// Last.fm's own API now requires a Pro subscription for API keys, so the
// primary path uses a free Last.fm mirror keyed by LASTFM_USERNAME.

const LASTFM_API_KEY = process.env.LASTFM_API_KEY;
const LASTFM_USERNAME = process.env.LASTFM_USERNAME;

const MIRROR_BASE = 'https://lastfm-last-played.biancarosa.com.br';
const CACHE_TTL_MS = 20000;

let cache = { at: 0, payload: null };

function spotifySearchUrl(artist, title) {
  const query = encodeURIComponent(`${artist} ${title}`);
  return `https://open.spotify.com/search/${query}`;
}

function pickImage(images) {
  if (!Array.isArray(images)) return null;
  const bySize = (size) => images.find((img) => img.size === size)?.['#text'];
  return bySize('extralarge') || bySize('large') || bySize('medium') || null;
}

function normalizeTrack(track) {
  if (!track) return null;

  const artist =
    typeof track.artist === 'string'
      ? track.artist
      : track.artist?.['#text'] || 'Unknown';
  const title = track.name || 'Unknown';
  const nowPlaying =
    track['@attr']?.nowplaying === 'true' || track['@attr']?.nowplaying === true;

  return {
    title,
    artist,
    url: spotifySearchUrl(artist, title),
    albumArt: pickImage(track.image) || null,
    isPlaying: nowPlaying,
  };
}

async function fetchFromMirror() {
  const res = await fetch(
    `${MIRROR_BASE}/${encodeURIComponent(LASTFM_USERNAME)}/latest-song`
  );
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`mirror error ${res.status}${detail ? ` — ${detail.slice(0, 120)}` : ''}`);
  }
  const data = await res.json();
  return normalizeTrack(data?.track);
}

async function fetchFromLastFm() {
  if (!LASTFM_API_KEY) throw new Error('LASTFM_API_KEY not configured');

  const url = new URL('https://ws.audioscrobbler.com/2.0/');
  url.searchParams.set('method', 'user.getRecentTracks');
  url.searchParams.set('user', LASTFM_USERNAME);
  url.searchParams.set('api_key', LASTFM_API_KEY);
  url.searchParams.set('format', 'json');
  url.searchParams.set('limit', '1');

  const res = await fetch(url.toString());
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Last.fm API error: ${res.status} — ${text}`);
  }

  const data = await res.json();
  const tracks = data?.recenttracks?.track;
  if (!tracks || tracks.length === 0) return null;
  return normalizeTrack(tracks[0]);
}

async function fetchRecentTrack() {
  const errors = [];

  try {
    return await fetchFromMirror();
  } catch (error) {
    errors.push(`mirror: ${error.message}`);
  }

  if (LASTFM_API_KEY) {
    try {
      return await fetchFromLastFm();
    } catch (error) {
      errors.push(`last.fm: ${error.message}`);
    }
  }

  throw new Error(errors.join('; '));
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  if (!LASTFM_USERNAME) {
    return res.status(200).json({
      track: null,
      needsSetup: true,
      message: 'LASTFM_USERNAME not configured',
    });
  }

  if (cache.payload && Date.now() - cache.at < CACHE_TTL_MS) {
    return res.status(200).json(cache.payload);
  }

  try {
    const track = await fetchRecentTrack();
    const payload = { track, needsSetup: false };
    cache = { at: Date.now(), payload };
    res.status(200).json(payload);
  } catch (error) {
    console.error('API error:', error);
    res.status(200).json({ track: null, needsSetup: false, error: error.message });
  }
}
