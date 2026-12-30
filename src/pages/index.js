import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const stories = [
  {
    title: 'The Unwritten Yuga',
    genre: 'Mythological fiction',
    path: '/articles/the-unwritten-yuga',
    image: require('@site/articles/images/story-1.png').default,
  },
  {
    title: 'The Park Between Two Worlds',
    genre: 'Personal essay',
    path: '/articles/the-park-between-two-worlds',
    image: require('@site/articles/images/story-4.png').default,
  },
];

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <main className={styles.portfolio}>
        <header>
          <h1>{siteConfig.title}</h1>
          <p>{siteConfig.tagline}</p>
          <Link className="button button--primary" to="/docs/docs">
            Explore Tetragon documentation
          </Link>
        </header>
        <h2><Link to="/articles">Creative Articles</Link></h2>
        <div className={styles.stories}>
          {stories.map(({title, genre, path, image}) => (
            <Link key={path} to={path}>
              <img src={image} alt="" />
              <small>{genre}</small>
              <h3>{title}</h3>
            </Link>
          ))}
        </div>
      </main>
    </Layout>
  );
}
