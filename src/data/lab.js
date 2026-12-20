// Snapshot of Testigo's synthetic booking fixture at d8cf34e.
export const checks = [
  ['Service health', 'Healthy', 'Healthy'],
  ['Available inventory', '4 seats', '0 seats'],
  ['Two-seat quote', '₱320', '₱340'],
  ['Zero seats', 'HTTP 422', 'HTTP 422'],
  ['Concurrent inventory reads', '4 seats', '0 seats'],
  ['Booking preview', '₱320', '₱340'],
  ['Missing passenger', 'Required', 'Required'],
  ['Last seat, six requests', '1 accepted', '1 accepted'],
];

export const artifacts = [
  ['Testigo', 'API collection', 'Three Postman checks for fares, invalid quantities and inventory. Start Testigo locally and use port 4319 for the baseline or 4320 for the seeded failures.', [['Postman JSON', 'booking.postman_collection.json']]],
  ['Testigo', 'Performance smoke test', 'Four virtual users sent 100 requests to the local quote endpoint. All 100 fares matched. The 95th percentile was 1.19 ms on this machine. Production latency will differ.', [['k6 script', 'quote.k6.js'], ['Run report', 'k6-report.txt']]],
  ['Sukli POS', 'Checkout bug report', 'Two tests failed before they could check the payment. See how a missing customer name hid the intended assertions.', [['Bug report & test cases', 'sukli.txt']]],
  ['BisaQuest', 'Bilingual test plan', 'A proposed test plan for English and Cebuano prompts, retries, interrupted saves and small screens.', [['Acceptance plan', 'reading-plan.txt']]],
];
