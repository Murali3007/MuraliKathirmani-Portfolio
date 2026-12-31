import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import {Redirect, useLocation} from '@docusaurus/router';
import About from '../components/About.mdx';
import styles from './index.module.css';

const sections = [
  {title: 'Resume', to: '/resume/', icon: 'M5 3h10l4 4v14H5z M14 3v5h5 M9 12h6 M9 16h4'},
  {title: 'Tetragon Documentation', to: '/docs/docs/', icon: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15'},
  {title: 'Blockchain Consensus Whitepaper', to: '/whitepapers/consensus-mechanisms/', icon: 'M4 3h16v18H4z M8 7h8 M8 16v-3 M12 16v-6 M16 16v-4'},
  {title: 'Creative Articles & Blogs', to: '/articles/', icon: 'M4 20l4-1L21 6l-3-3L5 16z M15 6l3 3 M12 21h9'},
];

export default function Home() {
  const {hash} = useLocation();
  const contactUrl = useBaseUrl('/reach-out/');
  const portraitUrl = useBaseUrl('/img/murali-kathirmani.jpeg');
  if (hash === '#reach-out') return <Redirect to={contactUrl} />;
  return (
    <Layout title="About Me" description="I simplify complex technology through clear, structured, and user-focused documentation.">
      <main className={styles.portfolio}>
        <header>
          <div className={styles.portrait}>
            <img src={portraitUrl} alt="Murali Kathirmani" width="768" height="768" />
          </div>
          <p className={styles.label}>About Me</p>
          <h1>Murali Kathirmani</h1>
          <p className={styles.tagline}>An engineer by education, a technical writer by profession, and a storyteller by choice.</p>
        </header>
        <article className={styles.bio}><About /></article>
        <nav className={styles.tiles} aria-label="Explore my portfolio">
          {sections.map(({title, icon, to}) => {
            return (
              <Link key={title} to={to} className={styles.tile}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
                <strong>{title}</strong>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            );
          })}
        </nav>
      </main>
    </Layout>
  );
}
