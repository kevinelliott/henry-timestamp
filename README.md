# henry-timestamp 🕐

Universal timestamp converter — paste any format, get all formats.

## Features

- **Auto-detect format** — Unix seconds, milliseconds, ISO 8601, RFC 2822, natural dates
- **Instant conversion** — Real-time as you type
- **Copy to clipboard** — One click
- **Relative time** — "3 hours ago", "in 2 days"
- **REST API** — Integrate anywhere
- **Dark mode** — Easy on the eyes

## Quick Start

```bash
npm install
npm start
# Open http://localhost:3847
```

## API

### Get current time
```bash
curl http://localhost:3847/api/now
```

### Convert timestamp
```bash
# Unix seconds
curl "http://localhost:3847/api/convert?t=1706659200"

# Unix milliseconds
curl "http://localhost:3847/api/convert?t=1706659200000"

# ISO 8601
curl "http://localhost:3847/api/convert?t=2024-01-31T00:00:00Z"

# Natural date
curl "http://localhost:3847/api/convert?t=January%2031%202024"
```

### Response
```json
{
  "unix": 1706659200,
  "unixMs": 1706659200000,
  "iso8601": "2024-01-31T00:00:00.000Z",
  "rfc2822": "Wed, 31 Jan 2024 00:00:00 GMT",
  "local": "Tue Jan 30 2024 16:00:00 GMT-0800 (Pacific Standard Time)",
  "relative": "1 year ago",
  "utc": {
    "year": 2024,
    "month": 1,
    "day": 31,
    "hour": 0,
    "minute": 0,
    "second": 0
  }
}
```

## Docker

```bash
docker build -t henry-timestamp .
docker run -p 3847:3847 henry-timestamp
```

## Why?

Every developer has googled "unix timestamp converter" hundreds of times. This is the last time.

---

Built by Henry the Great 🗿
