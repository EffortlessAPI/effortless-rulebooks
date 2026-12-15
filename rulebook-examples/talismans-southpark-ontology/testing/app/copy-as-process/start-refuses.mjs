#!/usr/bin/env node
// For the tests of the front (front.test.mjs): a start command that cannot start a copy and says why, as the Control Plane one does when its Secret is
// not set (town-copy/cpln/lib.mjs).
console.error('TOWN_COPY_CPLN_TOKEN is not set');
process.exit(1);
