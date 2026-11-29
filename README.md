# divyam-http-server

A small HTTP server built with Node.js that provides simple endpoints for testing HTML, JSON, UUID generation, custom status codes, and delayed responses.

## Requirements

- Node.js 14 or later
- npm

## Run locally

```bash
npm install
npm start
```

The server listens on `http://localhost:3000`.

## Endpoints

| Endpoint | Response |
| --- | --- |
| `/html` | HTML page containing a programming quote |
| `/json` | A sample JSON slideshow |
| `/uuid` | A JSON object containing a randomly generated UUID |
| `/status/<code>` | Plain text response with the requested HTTP status code |
| `/delay/<seconds>` | Plain text response after the specified delay |

For example:

```bash
curl http://localhost:3000/html
curl http://localhost:3000/json
curl http://localhost:3000/uuid
curl -i http://localhost:3000/status/404
curl http://localhost:3000/delay/2
```

Unknown paths return `404 Not Found`.
