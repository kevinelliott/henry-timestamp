const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3847;

app.use(express.json());
app.use(express.static('public'));

// Parse any timestamp format and return all formats
function parseTimestamp(input) {
  let date;
  const trimmed = String(input).trim();
  
  // Try parsing as number (Unix timestamp)
  const num = Number(trimmed);
  if (!isNaN(num) && trimmed !== '') {
    // Detect seconds vs milliseconds
    if (num > 1e12) {
      date = new Date(num); // milliseconds
    } else {
      date = new Date(num * 1000); // seconds
    }
  } else {
    // Try parsing as date string
    date = new Date(trimmed);
  }
  
  if (isNaN(date.getTime())) {
    return null;
  }
  
  return formatDate(date);
}

function formatDate(date) {
  const now = new Date();
  const diffMs = now - date;
  const diffSec = Math.floor(Math.abs(diffMs) / 1000);
  const isFuture = diffMs < 0;
  
  // Calculate relative time
  let relative;
  if (diffSec < 60) {
    relative = isFuture ? `in ${diffSec} seconds` : `${diffSec} seconds ago`;
  } else if (diffSec < 3600) {
    const mins = Math.floor(diffSec / 60);
    relative = isFuture ? `in ${mins} minute${mins > 1 ? 's' : ''}` : `${mins} minute${mins > 1 ? 's' : ''} ago`;
  } else if (diffSec < 86400) {
    const hours = Math.floor(diffSec / 3600);
    relative = isFuture ? `in ${hours} hour${hours > 1 ? 's' : ''}` : `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else if (diffSec < 2592000) {
    const days = Math.floor(diffSec / 86400);
    relative = isFuture ? `in ${days} day${days > 1 ? 's' : ''}` : `${days} day${days > 1 ? 's' : ''} ago`;
  } else if (diffSec < 31536000) {
    const months = Math.floor(diffSec / 2592000);
    relative = isFuture ? `in ${months} month${months > 1 ? 's' : ''}` : `${months} month${months > 1 ? 's' : ''} ago`;
  } else {
    const years = Math.floor(diffSec / 31536000);
    relative = isFuture ? `in ${years} year${years > 1 ? 's' : ''}` : `${years} year${years > 1 ? 's' : ''} ago`;
  }
  
  return {
    unix: Math.floor(date.getTime() / 1000),
    unixMs: date.getTime(),
    iso8601: date.toISOString(),
    rfc2822: date.toUTCString(),
    local: date.toString(),
    localDate: date.toLocaleDateString(),
    localTime: date.toLocaleTimeString(),
    relative: relative,
    utc: {
      year: date.getUTCFullYear(),
      month: date.getUTCMonth() + 1,
      day: date.getUTCDate(),
      hour: date.getUTCHours(),
      minute: date.getUTCMinutes(),
      second: date.getUTCSeconds()
    }
  };
}

// API: Convert timestamp
app.get('/api/convert', (req, res) => {
  const { t, timestamp } = req.query;
  const input = t || timestamp;
  
  if (!input) {
    return res.json(formatDate(new Date()));
  }
  
  const result = parseTimestamp(input);
  if (!result) {
    return res.status(400).json({ error: 'Invalid timestamp format' });
  }
  
  res.json(result);
});

// API: Current time
app.get('/api/now', (req, res) => {
  res.json(formatDate(new Date()));
});

// API: Parse and convert (POST)
app.post('/api/convert', (req, res) => {
  const { timestamp } = req.body;
  
  if (!timestamp) {
    return res.json(formatDate(new Date()));
  }
  
  const result = parseTimestamp(timestamp);
  if (!result) {
    return res.status(400).json({ error: 'Invalid timestamp format' });
  }
  
  res.json(result);
});

// For local development
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🕐 henry-timestamp running at http://localhost:${PORT}`);
  });
}

// Export for Vercel
module.exports = app;
