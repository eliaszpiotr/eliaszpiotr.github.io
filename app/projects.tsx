'use client';

import { useState } from 'react';

const projects = [
  {
    repo: 'Work-Schedule', title: 'Work Scheduler', category: 'Applications',
    tools: 'Python, PySide6, SQLite',
    text: 'I built this desktop app after working in a pharmacy. It checks staff coverage against Polish scheduling rules, accounts for public holidays and prints the final rota. One pharmacy uses it every day.',
  },
  {
    repo: 'Spacing-Based-Watermark', title: 'Spacing-based watermarking', category: 'Research & data',
    tools: 'Python, PyTorch, Hugging Face',
    text: 'For my master’s thesis, I studied whether a watermark hidden in the distances between common words survives editing. I tested how much information could be recovered after words were added, removed or replaced.',
  },
  {
    repo: 'Kornimate/medical-topic-modeling', title: 'Medical topic modeling', category: 'Research & data',
    tools: 'Natural language processing, MeSH',
    text: 'Our team grouped clinical trials by the topics in their summaries. We combined text embeddings with medical subject headings and condition labels to make the groups easier to interpret.',
  },
  {
    repo: 'Surfing-Project', title: 'Surfing Project', category: 'Applications',
    tools: 'Django, PostgreSQL, Docker',
    text: 'Surfers can pick a spot, plan a session and see who’s joining. I built the session and profile features, along with private messages, group chats and photo sharing.',
  },
  {
    repo: 'US-Accidents-Visualization-Dashboard', title: 'US accidents dashboard', category: 'Research & data',
    tools: 'Dash, Plotly, Polars',
    text: 'Four linked views show US traffic accidents from 2016 to 2023. Selecting a region on the map filters the charts by time, weather and severity. I reworked our Aarhus group project to simplify setup and navigation.',
  },
  {
    repo: 'cobol-bank-batch', title: 'Nightly bank batch', category: 'Applications',
    tools: 'COBOL, JCL, PostgreSQL',
    text: 'A simulation of a bank’s overnight processing run. It flags invalid records, posts deposits, withdrawals and transfers, then produces daily totals. The same programs run locally with GnuCOBOL and on z/OS.',
  },
  {
    repo: 'SurfingApp', title: 'Surfing App', category: 'Applications',
    tools: 'Swift, Core Data, WeatherKit',
    text: 'An iOS project for exploring surf spots on an interactive map. It stores locations on the device and uses WeatherKit to look up local conditions.',
  },
  {
    repo: 'SoftwareProjectManagement', title: 'Software project management', category: 'Applications',
    tools: 'Java 17, Spring Boot, MySQL',
    text: 'Tomasz Jankowski and I built the backend for a project tracker in our Web Applications course. The data model connects tasks and issues to sprints, boards and individual columns.',
  },
  {
    repo: 'SurferGuide', title: 'Surfer Guide', category: 'Applications',
    tools: 'Python, Django',
    text: 'My final project for the Python developer course was a shared directory of surf spots. Registered users could add locations and share their experiences with people planning a trip.',
  },
  {
    repo: 'eliaszpiotr.github.io', title: 'Personal website', category: 'Personal',
    tools: 'Next.js, TypeScript, GitHub Pages',
    text: 'The source for this portfolio. Next.js builds a static site and GitHub Actions publishes it to GitHub Pages when I update the main branch.',
  },
];

export default function Projects() {
  const [filter, setFilter] = useState('All projects');
  const visible = projects.filter(p => filter === 'All projects' || p.category === filter);
  return (
    <section id="projects">
      <div className="sectionHeading">
        <h2>Projects</h2>
        <label>
          <select aria-label="Filter projects" value={filter} onChange={event => setFilter(event.target.value)}>
            <option>All projects</option>
            {[...new Set(projects.map(p => p.category))].map(group => <option key={group}>{group}</option>)}
          </select>
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>
        </label>
      </div>
      <ul aria-live="polite">
        {visible.map(p => (
          <li key={p.repo}>
            <a className="row" href={'https://github.com/' + (p.repo.includes('/') ? p.repo : 'eliaszpiotr/' + p.repo)}>
              <div><h3>{p.title}</h3><small>{p.tools}</small></div>
              <p>{p.text}</p>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-label="Open on GitHub"><path d="M4 16 16 4M5 4h11v11"/></svg>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
