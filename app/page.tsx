import Skills from './skills';
import Projects from './projects';

const email = 'eliasz.piotr@icloud.com';
const github = 'https://github.com/eliaszpiotr';
const linkedin = 'https://www.linkedin.com/in/eliasz-piotr-b21330256/';

function Wave() {
  const lines = Array.from({ length: 49 }, (_, i) => {
    const t = i / 48;
    const points = Array.from({ length: 97 }, (_, j) => {
      const x = j / 96;
      const swell = (center: number, width: number) => Math.exp(-(((x - center) / width) ** 2));
      const y = 154 + 52*t - (145 - 91*t)*swell(.66 - .29*t, .153 + .051*t)
        - (26 + 8*t)*swell(.24 + .59*t, .16) + 10*Math.sin(x*11 + t*4);
      return (j ? 'L' : 'M') + j*5 + ' ' + y.toFixed(1);
    });
    return <path key={i} d={points.join('')} />;
  });
  return <svg className="wave" viewBox="0 0 480 220" aria-hidden="true">{lines}</svg>;
}

function RecordRow({title, date, place, children}: {
  title: string; date: string; place: string; children: React.ReactNode;
}) {
  return <article className="row">
    <div><h3>{title}</h3><small>{date}</small></div>
    <div><h4>{place}</h4>{children}</div>
  </article>;
}

export default function Home() {
  return (
    <>
      <header id="top">
        <a className="mark" href="#top" aria-label="Eliasz Piotr home">EP</a>
        <nav>
          <a href="#education">Education</a>
          <a href="#certifications">Certifications</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <section className="intro" aria-label="About me">
          <div>
            <h1>Eliasz Piotr</h1>
            <p>I’m a software developer based in Aarhus, Denmark. I work mostly in Python, building backend systems and tools for exploring data.</p>
            <div className="links">
              <a className="download" href="/Eliasz_Piotr_CV.pdf" download>
                Download CV
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20">
                  <path d="M10 2v11m-5-5 5 5 5-5M3 14v3h14v-3" />
                </svg>
              </a>
              <a href={github}>GitHub</a>
              <a href={linkedin}>LinkedIn</a>
              <a href={'mailto:' + email}>Email</a>
            </div>
          </div>
          <Wave />
        </section>
        <section id="education">
          <h2>Education</h2>
          <RecordRow title="Aarhus University" date="Aug 2024 – Jun 2026" place="MSc in Computer Science">
            <p>I studied cryptography, machine learning and artificial intelligence, with a particular interest in how to establish the origin of machine-generated text.</p>
            <p>My thesis, <a href={github + '/Spacing-Based-Watermark'}>Spacing-Based Watermarking for LLM-Generated Text</a>, explored how to encode information in the number of words between selected function words. I used error correction and synchronization markers to recover the message when edits shifted those positions.</p>
          </RecordRow>
          <RecordRow title="Poznań University of Economics and Business" date="Oct 2020 – Jul 2024" place="BSc in Computer Science and Econometrics">
            <p>I studied programming and relational databases alongside statistics and econometrics. My specialization, Electronic Business, focused on how companies use information systems to organize their work and analyze business data.</p>
          </RecordRow>
        </section>
        <section id="certifications">
          <h2>Certifications</h2>
          <RecordRow title="IBM" date="Oct 2026" place="Enterprise COBOL Programming with VSCode">
            <p>I used COBOL in <a href={github + '/cobol-bank-batch'}>Nightly Bank Batch</a>, a project that simulates how a bank checks transactions, updates account balances and prepares daily reports.</p>
          </RecordRow>
          <RecordRow title="Cambridge English" date="2024" place="C1 Advanced (CAE)">
            <p>English proficiency at CEFR level C1, assessed through reading, writing, listening and speaking.</p>
          </RecordRow>
          <RecordRow title="Coders Lab" date="2022" place="Python Developer Programme">
            <p>I built web applications with Django, Flask and PostgreSQL. The course covered object-oriented Python, testing, Git and Scrum. For my final project I built <a href={github + '/SurferGuide'}>Surfer Guide</a>.</p>
          </RecordRow>
        </section>
        <Skills />
        <Projects />
        <section id="experience">
          <h2>Experience</h2>
          <RecordRow title="Apteka Eliasz sp. z o.o." date="May 2022 – Sep 2025 · Seasonal" place="Pharmacy Operations Assistant">
            <p>During the busy summer months in Ustronie Morskie, Poland, I coordinated orders and deliveries, checked invoices and tracked shortages. I also helped seasonal staff organize their shifts. That experience shaped the coverage checks in <a href={github + '/Work-Schedule'}>Work Scheduler</a>.</p>
          </RecordRow>
          <RecordRow title="Ustronie Morskie Commune" date="Jun 2018 – Aug 2021 · Seasonal" place="Maritime Lifeguard">
            <p>I monitored sea and weather conditions on the Polish coast and warned swimmers when conditions changed. I worked with the rescue team on water rescues, operated a jet ski and provided first aid.</p>
          </RecordRow>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <div className="row">
            <a href={'mailto:' + email}>{email}</a>
            <p>I’m interested in roles in backend development, data engineering and applied machine learning.</p>
          </div>
        </section>
      </main>
      <footer><span>© 2026 Eliasz Piotr</span><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
