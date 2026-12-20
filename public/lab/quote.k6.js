import http from 'k6/http';
import { check } from 'k6';

// Start Testigo locally with npm run dev before running this smoke test.
export const options = {
  scenarios: { quotes: { executor: 'shared-iterations', vus: 4, iterations: 100 } },
  thresholds: { checks: ['rate==1'], http_req_failed: ['rate==0'] },
};

export default function () {
  const result = http.get('http://127.0.0.1:4319/api/quote?seats=2');
  check(result, { 'correct two-seat fare': r => r.status === 200 && r.json('total') === 320 });
}
