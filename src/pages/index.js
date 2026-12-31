import Heading from '@theme/Heading';
import {useEffect} from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useHistory, useLocation} from '@docusaurus/router';
import {projects, Project, Invitation} from '../components/Portfolio';
import styles from './index.module.css';

const areas = [
  ['API and developer documentation','REST references, authentication, integration guides and developer onboarding.','ReadMe, Markdown, GitHub','M8 5L2 12l6 7M16 5l6 7-6 7M14 3l-4 18'],
  ['Product documentation','User guides, release notes, quick references, knowledge base articles and in-product help.','','M4 2h12l4 4v16H4zM8 9h8M8 13h8M8 17h5'],
  ['Docs-as-code','Review content changes in version control and publish repeatable builds.','Git, GitHub, Markdown, Docusaurus, VS Code, GitHub Pages','M6 5v14M6 14Q18 14 18 5M4 3h4v4H4zM16 3h4v4h-4zM4 17h4v4H4z'],
  ['Structured authoring','Build modular topics that can be reused across products and formats.','DITA, XML, Oxygen XML Editor, MadCap Flare','M2 3h8v8H2zM14 3h8v8h-8zM2 15h20v6H2z'],
  ['Content strategy','Analyse support tickets and audits to improve information architecture, reuse and editorial consistency.','Confluence, SharePoint','M3 3h18v6H3zM12 9v5M5 20v-6h14v6'],
  ['Visual communication','Create product walkthroughs, interactive demonstrations, instructional videos and annotated screenshots.','Arcade, Camtasia, Snagit','M2 4h20v16H2zM10 8l6 4-6 4z'],
];
const steps = [
  ['Understand the audience','Identify the reader’s role, permissions and definition of success.'],
  ['Explore the product','Walk through the task and record what the interface or API actually returns.'],
  ['Identify information gaps','Compare support questions with the steps readers can find today.'],
  ['Structure the content','Separate prerequisites, instructions, reference material and recovery steps.'],
  ['Write and illustrate','Use the product’s labels and add a visual where a decision is hard to describe.'],
  ['Validate with stakeholders','Ask engineers to check behaviour and a reader to try the steps.'],
  ['Publish and improve','Check the rendered page and revisit it when releases or support questions reveal gaps.'],
];
const title = 'Murali Kathirmani | Technical Writer & API Documentation Specialist';
const description = "Explore Murali Kathirmani's technical writing portfolio, featuring API documentation, payment integration guides, docs-as-code projects, technical whitepapers and creative writing.";

export default function Home() {
  const {hash} = useLocation();
  const history = useHistory();
  const contact = useBaseUrl('/reach-out/');
  const portrait = useBaseUrl('/img/murali-kathirmani.jpeg');
  useEffect(() => {if (hash === '#reach-out') history.replace(contact);}, [hash, history, contact]);
  return <Layout title={title} description={description}>
    <Head>
      <title>{title}</title>
      <meta property="og:title" content={title}/>
      <script type="application/ld+json">{JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Murali Kathirmani',jobTitle:'Technical Writer',url:'https://murali3007.github.io/MuraliKathirmani-Portfolio/',sameAs:['https://www.linkedin.com/in/murali-kathirmani/','https://github.com/Murali3007']})}</script>
    </Head>
    <main className={styles.portfolio}>
      <header className={styles.hero}>
        <div>
          <p className={styles.label}>Technical writer • API documentation • Fintech</p>
          <h1>Murali Kathirmani</h1>
          <p className={styles.intro}>At Valor PayTech, I write REST API guides for developers integrating payments and point-of-sale walkthroughs for merchants.</p>

          <div className={styles.actions}>
            <a href="#work" className="button button--primary">View work</a>
            <Link to="/resume/" className="button button--outline button--primary">View resume</Link>
            <Link to="/reach-out/">Get in touch</Link>
          </div>
        </div>
        <img src={portrait} width="768" height="768" alt="Murali Kathirmani" />
      </header>
      <section>
        <Heading as="h2" id="work">Selected work</Heading>
        <div className={styles.grid}>{projects.map(project => <Project key={project.id} project={project}/>)}</div>
        <div className={styles.actions}><Link to="/lab/">Visit the Documentation Lab →</Link><Link to="/behind/">Behind this portfolio →</Link></div>
      </section>
      <section><h2>Professional expertise</h2>
        <div className={styles.grid}>{areas.map(([name,copy,tools,path]) => <div key={name}>
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" stroke="var(--ifm-color-primary)" strokeWidth="1.6" fill="none"><path d={path}/></svg>
          <h3>{name}</h3><p>{copy}</p>{tools && <small>{tools}</small>}
        </div>)}</div>
      </section>
      <section><h2>How I approach documentation</h2>
        <div className={styles.method}><div>
          <ol className={styles.questions}><li>Who am I writing for?</li><li>What are they trying to accomplish?</li><li>What could prevent them from accomplishing it?</li></ol>
        </div>
        <ol className={styles.steps}>{steps.map(([name,copy], i) => <li key={name}><details><summary><span>0{i+1}</span> {name}</summary><p>{copy}</p></details></li>)}</ol></div>
      </section>
      <section><h2>Professional experience</h2>
        <p>Before joining Valor PayTech, I worked at <strong>NIST Global</strong>, where I turned product specifications into procedures and training materials. My earlier safety roles at CBRE and Voltech taught me to ask what could go wrong at each step.</p>
        <Link to="/resume/">View my experience and qualifications →</Link>
      </section>
      <section><h2>Beyond technical writing</h2>
        <p>In a Delhi park, an evening walk became a story about justice. In <em>The Unwritten Yuga</em>, a mother questions the price of victory.</p>
        <Link to="/articles/">Read my essays and fiction →</Link>
      </section>
      <Invitation />
    </main>
  </Layout>;
}
