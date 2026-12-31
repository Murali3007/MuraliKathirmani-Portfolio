import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import Download from './Download';
import styles from '../pages/index.module.css';

export const projects = [
  {
    id: 'pulsepay', title: 'PulsePay', category: 'Fintech · Developer documentation',
    type: 'Independent fictional API', audience: 'Integration developers', tools: 'MDX, React, JSON',
    summary: 'I designed a fictional payment API and documented when to retry a request, check its status or ask for a new payment method.',
    path: '/pulsepay/', action: 'Compare payment scenarios',
    problem: 'A timeout does not tell a developer whether money moved. A blind retry could duplicate a charge.',
    approach: 'I paired a stable payment ID with an idempotency key and placed recovery guidance next to each response. The local simulator shows why an unknown outcome needs a lookup rather than a new payment.',
    lesson: 'Writing the recovery path exposed a missing requirement: developers need a way to identify the payment even when the first response is incomplete.',
  },
  {
    id: 'tetragon', title: 'Tetragon Documentation', category: 'Cloud-native security · Docs-as-code',
    type: 'Independent documentation recreation', audience: 'Platform engineers', tools: 'Docusaurus, Markdown, GitHub, VS Code',
    summary: 'I adapted existing Tetragon material for Docusaurus and reorganised the first session around installation, verification and observation.',
    path: '/docs/docs/', action: 'Explore Tetragon',
    source: 'https://github.com/Murali3007/MuraliKathirmani-Portfolio/tree/main/docs',
    problem: 'An alphabetical list put enforcement before installation. A new reader could open a policy exercise without a running environment.',
    approach: 'I separated alternative installation paths from shared verification steps, aligned topic cards with sidebar order and kept existing deep links. The upstream project supplies the technical content, commands and examples. My work is the adaptation, navigation and publishing implementation.',
    lesson: 'A usable sequence needs to hold across the landing page, sidebar and next-page links. Preserving a stable URL can matter more than shortening it.',
  },
  {
    id: 'consensus', title: 'Blockchain Consensus Mechanisms', category: 'Technical research · Whitepaper',
    type: 'Independent technical whitepaper', audience: 'Architects and developers', tools: 'Word, MDX, PDF',
    summary: 'I compared how Bitcoin, Ethereum and Antelope select block producers and what finality means for a merchant accepting payments.',
    path: '/whitepapers/consensus-mechanisms/', action: 'Read whitepaper',
    problem: 'A single transactions-per-second figure hides differences in workloads, finality and network design.',
    approach: 'I separated consensus rules from implementation choices and replaced unsupported rankings with a decision matrix, use cases and source notes.',
    lesson: 'The useful comparison is not which mechanism wins, but which assumptions a team can test and accept.',
  },
];

export function Project({project: p, detail = false}) {
  return <article className={styles.project}>
    <p className={styles.label}>{p.category}</p>
    {detail ? <Heading as="h2" id={p.id}>{p.title}</Heading> : <h3>{p.title}</h3>}
    <p>{p.summary}</p>
    {detail && <dl>{[['Type',p.type],['Audience',p.audience],['Tools',p.tools]].map(([key,value]) =>
      <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>}
    {detail && <>
      <h3>Problem</h3><p>{p.problem}</p>
      <h3>My approach</h3><p>{p.approach}</p>
      {p.source && <p>Adapted from the <a href="https://tetragon.io/docs/">official Tetragon documentation</a>. This project is independent of the Tetragon team.</p>}
      <h3>What I learned</h3><p>{p.lesson}</p>
    </>}
    <div className={styles.links}>
      <Link to={p.path}>{p.action} →</Link>
      {detail && p.source && <a href={p.source}>View implementation</a>}
      {!detail && <Link to={'/projects/#'+p.id} aria-label={'Read case study: '+p.title}>Read case study</Link>}
      {detail && p.id === 'consensus' && <Download file="whitepaper" />}
    </div>
  </article>;
}

export function Invitation() {
  return <section><h2>Let’s work together.</h2>
    <p>Have a documentation project in mind or a question about my work?</p>
    <Link className="button button--primary" to="/reach-out/">Get in touch</Link>
  </section>;
}
