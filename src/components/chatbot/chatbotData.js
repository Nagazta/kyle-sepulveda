import { profile } from '../../data/profile.js';
import { skills } from '../../data/skills.js';
import { projects } from '../../data/projects.js';
import { experiences } from '../../data/experience.js';

const normalize = (text) => String(text ?? '').toLowerCase().replaceAll('é', 'e').replace(/[^a-z0-9]+/g, ' ').trim();
const includesPhrase = (query, phrase) => (' ' + query + ' ').includes(' ' + normalize(phrase) + ' ');

// Prefer named projects and specific intents over broad keywords such as "work".
export function getBotResponse(input) {
  const query = normalize(input);
  const matches = (...phrases) => phrases.some(phrase => includesPhrase(query, phrase));
  const project = matches('capstone') ? projects.find(item => item.category === 'Capstone') : projects.find(item =>
    matches(item.title, ...(item.aliases ?? []))
  );
  if (project) {
    return [project.title + ' — ' + project.description, 'Role: ' + project.role,
      'Stack: ' + Object.values(project.tech).join('; '),
      project.github ? 'GitHub: ' + project.github : 'Private repository.', project.demo ? 'Website: ' + project.demo : 'No public demo is listed.'].join('\n');
  }
  if (matches('resume', 'cv')) return 'Download Kyle’s résumé below.';
  if (matches('availability', 'available', 'open to work')) return 'Kyle is based in Cebu and open to junior QA, test automation and backend roles. Contact ' + profile.email + '.';
  if (matches('graduation', 'graduate')) return 'Expected graduation from CIT University is ' + profile.graduation + '.';
  if (matches('lab', 'qa lab')) return 'The QA Engineering Lab compares Testigo runs and includes a Postman collection, k6 report, bug report and test plan.';
  if (matches('salary', 'certification', 'certifications')) {
    return 'That information is not confirmed in the portfolio. Please contact Kyle at ' + profile.email + '.';
  }
  if (matches('contact', 'email', 'hire', 'reach', 'linkedin', 'get in touch')) {
    return 'You can reach Kyle at:\nEmail: ' + profile.email + '\nGitHub: ' + profile.github + '\nLinkedIn: ' + profile.linkedin;
  }
  if (matches('internship', 'intern', 'oltek', 'work experience', 'where does kyle work', 'where do you work', 'job', 'employment', 'experience', 'tester', 'smoke testing', 'tickets')) {
    const job = profile.employment;
    return [
      job.title + ' at ' + job.organization + ' (' + job.date + ')',
      job.scope + '. Project details are confidential.',
      ...job.responsibilities.map(task => '• ' + task),
    ].join('\n');
  }
  if (matches('qa skills', 'testing skills', 'test automation', 'playwright', 'regression testing', 'api testing')) {
    return 'Kyle’s QA and testing toolkit includes: ' + skills.qa.join(', ') + '.';
  }
  if (matches('qa', 'testing', 'role', 'developer')) {
    return 'Kyle is a QA Intern at Oltek. His development roles are personal and academic project roles, not professional software developer employment.';
  }
  if (matches('tech', 'stack', 'skills', 'technologies', 'languages', 'tools', 'frameworks', 'programming', 'backend', 'frontend')) {
    return 'Kyle lists these technologies:\n' + Object.entries(skills).map(([name, items]) => name + ': ' + items.join(', ')).join('\n');
  }
  if (matches('community', 'communities', 'volunteer', 'volunteering', 'events', 'pizzapy', 'gdg', 'seds')) {
    return experiences.filter(item => item.type === 'volunteer').map(item => item.organization + ': ' + item.title + ' — ' + item.description).join('\n');
  }
  if (matches('education', 'school', 'university', 'study', 'degree', 'college', 'cit')) {
    return experiences.filter(item => item.type === 'education').map(item => item.organization + ' — ' + item.title + ' (' + item.date + ') — ' + item.description).join('\n');
  }
  if (matches('projects', 'project', 'work', 'portfolio', 'built', 'github', 'repositories', 'repos', 'demo')) {
    return 'Featured projects: ' + projects.filter(item => item.images).map(item => item.title).join(', ') + '. Ask about any project by name or explore ' + profile.github + '.';
  }
  if (matches('ai', 'artificial intelligence', 'blockchain', 'web3')) return 'Kyle is exploring AI and blockchain technology alongside backend development.';
  if (matches('about', 'background', 'who are you', 'who is kyle', 'introduce', 'story')) return 'Kyle Sepulveda is a QA intern at Oltek studying Information Technology at CIT University. He is interested in backend development and builds personal and academic software projects.';
  if (matches('thanks', 'thank you')) return "You're welcome! Happy to help.";
  if (matches('bye', 'goodbye', 'see you')) return 'Goodbye! Feel free to explore the portfolio.';
  if (matches('hi', 'hello', 'hey', 'greetings')) return "Hello! Ask me about Kyle's skills, projects, education or contact information.";
  const skill = Object.values(skills).flat().find(item => includesPhrase(query, item));
  if (skill) return skill + ' is listed in Kyle’s Skills section.';
  return "I don't have confirmed information about that. Try asking about Kyle's projects, skills, education, community work or contact details.";
}
