import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {projects, Project} from '../components/Portfolio';
import styles from './index.module.css';

export default function Projects() {
  return <Layout title="Case studies" description="Decisions behind my payment API, Tetragon recreation and blockchain whitepaper.">
    <main className={styles.reading}>
      <h1>Project case studies</h1>
      <p><Link to="/behind/">Behind this portfolio</Link> · <Link to="/lab/">Documentation Lab</Link></p>
      {projects.map(project => <Project key={project.id} project={project} detail />)}
    </main>
  </Layout>;
}
