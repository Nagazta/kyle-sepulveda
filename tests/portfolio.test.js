import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getBotResponse } from '../src/components/chatbot/chatbotData.js';
import { fetchPublicTimeline, publicRepository, readCache, writeCache, cacheKey, safeUrl } from '../src/data/githubTimeline.js';

test('chat recognizes multi-word questions, not substring collisions', () => {
  assert.match(getBotResponse('Which skills does Kyle have?'), /Python/);
  assert.match(getBotResponse('Can I hire Kyle?'), /kyle.sepulveda27@gmail.com/);
  assert.match(getBotResponse('What about his work experience?'), /QA Intern at Oltek/);
  assert.match(getBotResponse('What about RoadWatch?'), /Spring Boot/);
  assert.match(getBotResponse('Where is his CV?'), /not confirmed/);
  assert.match(getBotResponse('shipping'), /don't have confirmed/);
  assert.match(getBotResponse('Hello'), /Hello/);
});
const repo = { id: 1, name: 'example', owner: {login:'Nagazta'}, private: false, fork: false, html_url: 'https://github.com/Nagazta/example', created_at: '2025-01-01', pushed_at: '2025-02-01', language: 'JavaScript' };
test('repository processing excludes private data and unsafe links', () => {
  assert.equal(publicRepository({...repo, private:true}), null);
  assert.equal(publicRepository({...repo, fork:true}), null);
  assert.equal(safeUrl('javascript:alert(1)'), null);
  const result = publicRepository({...repo, homepage:'javascript:alert(1)'}, [{commit:{author:{date:'2025-02-02'}}}], Date.parse('2025-03-01'));
  assert.equal(result.homepage, null);
  assert.equal(result.commitsByMonth['2025-02'], 1);
  assert.equal(result.status, 'ongoing');
  assert.equal(result.role, 'Public repository');
});
test('cache handles expiry, malformed and unavailable storage', () => {
  const memory = new Map();
  const storage = {getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
  writeCache(storage,'Nagazta',[publicRepository(repo)],1000);
  assert.equal(readCache(storage,'Nagazta',1500).fresh,true);
  assert.equal(readCache(storage,'Nagazta',3601001).fresh,false);
  assert.ok(readCache(storage,'Nagazta',1500).projects[0].createdAt instanceof Date);
  memory.set(cacheKey('Nagazta'),'{bad');
  assert.equal(readCache(storage,'Nagazta'),null);
  assert.equal(readCache(undefined,'Nagazta'),null);
  assert.doesNotThrow(()=>writeCache(undefined,'Nagazta',[]));
});
test('public timeline calls only public endpoints without credentials', async () => {
  const urls=[];
  const fetcher=async (url,options)=>{
    urls.push(url);
    assert.equal(options.headers,undefined);
    return {ok:true,json:async()=>url.includes('/commits?') ? [] : [repo,{...repo,id:2,private:true}]};
  };
  const items=await fetchPublicTimeline('Nagazta',{fetcher});
  assert.equal(items.length,1);
  assert.equal(urls.length,2);
  assert.match(urls[0],/\/users\/Nagazta\/repos/);
  assert.match(urls[1],/\/repos\/Nagazta\/example\/commits/);
});
test('rate limits are handled without pretending data is available', async () => {
  await assert.rejects(fetchPublicTimeline('Nagazta',{fetcher:async()=>({ok:false,status:403})}),/rate limit/);
});

test('chat distinguishes QA internship from personal development projects', () => {
  assert.match(getBotResponse('Where does Kyle work?'), /QA Intern at Oltek/);
  assert.match(getBotResponse('Tell me about the internship'), /June 15, 2026/);
  assert.match(getBotResponse('QA skills'), /Playwright/);
  assert.match(getBotResponse('Is Kyle a developer?'), /not professional software developer employment/);
  assert.match(getBotResponse('About Kyle'), /QA intern at Oltek/);
  assert.match(getBotResponse('What is his internship salary?'), /not confirmed/);
});
