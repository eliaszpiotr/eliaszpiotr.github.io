'use client';

import { useState } from 'react';

const groups = [
  ['Programming', 'Python, SQL, Java, COBOL, Swift, TypeScript, JavaScript'],
  ['Backend & APIs', 'Django, Flask, FastAPI, Spring Boot, REST APIs'],
  ['Databases', 'PostgreSQL, SQLite, MySQL, SQLAlchemy, Alembic, Spring Data JPA'],
  ['Data analysis', 'Pandas, Polars, NumPy, statistics, econometrics'],
  ['Data visualization', 'Plotly, Dash, interactive maps, linked charts'],
  ['Machine learning & NLP', 'PyTorch, TensorFlow, scikit-learn, Hugging Face, LLMs, text watermarking, embeddings, topic modeling'],
  ['Web, desktop & mobile', 'Next.js, HTML, CSS, PySide6, Core Data, WeatherKit'],
  ['Development & delivery', 'Git, Docker, pytest, GitHub Actions, CI/CD, IBM mainframe (z/OS), JCL, Agile, Scrum'],
  ['Spoken languages', 'Polish (native), English (C1), Danish (A2)'],
];

export default function Skills() {
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const matches = groups.filter(group => group.some(value => value.toLowerCase().includes(term)));

  return (
    <section id="skills">
      <div className="sectionHeading">
        <h2>Skills &amp; technologies</h2>
        <label className="skillSearch">
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8" cy="8" r="6"/><path d="m12.5 12.5 5 5"/>
          </svg>
          <input type="search" aria-label="Search skills" placeholder="Search skills" value={query}
            onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <div aria-live="polite">
        {matches.length ? (
          <dl>
            {matches.map(([category, items]) => (
              <div key={category}>
                <dt>{category}</dt>
                <dd>{items.split(', ').map((item, index) => (
                  <span key={item}>{index > 0 && ', '}
                    {term && item.toLowerCase().includes(term) ? <strong>{item}</strong> : item}
                  </span>
                ))}</dd>
              </div>
            ))}
          </dl>
        ) : <p>No matching skills. <button onClick={() => setQuery('')}>Show all skills</button></p>}
      </div>
    </section>
  );
}
