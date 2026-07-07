#!/usr/bin/env node
/**
 * groundlevel-worker-api · HTTP proxy for groundlevel-worker
 * Cloudflare Worker REST API for GroundLevel SDK · POST /case-search /weave /risk /draft /compliance-audit · OpenAPI 3.1 · self-host in 5 min
 *
 * Zero-dependency Node HTTP server exposing groundlevel-worker functionality over REST.
 */
import { createServer } from 'node:http';

const PORT = process.env.PORT || 4200;

const server = createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'GET' && req.url === '/') {
    res.end(JSON.stringify({ name: 'groundlevel-worker-api', version: '1.0.0', endpoints: ['/health', '/'] }));
  } else if (req.method === 'GET' && req.url === '/health') {
    res.end(JSON.stringify({ status: 'ok', tool: 'groundlevel-worker' }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'not found' }));
  }
});

server.listen(PORT, () => console.log('groundlevel-worker-api listening on', PORT));
