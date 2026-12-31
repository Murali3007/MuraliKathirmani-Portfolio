import Link from '@docusaurus/Link';
import styles from './Stories.module.css';

const stories = [
  ['the-park-between-two-worlds','The Park Between Two Worlds','Personal essay','5 December 2026','13fe06241c0b',require('@site/articles/images/story-4.png').default,
    'An attempted robbery during an evening walk in Delhi made me reconsider the two neighbourhoods on either side of the park, and what I thought I knew about justice.'],
  ['the-unwritten-yuga','The Unwritten Yuga','Mythological fiction','14 December 2026','9390b1027bc8',require('@site/articles/images/story-1.png').default,
    'The war at Kurukshetra is over. A woman lights two lamps for the husband and son who never came home. What does the victory of dharma mean to her?'],
];

export default function Stories() {
  return stories.map(([slug,title,genre,date,id,image,summary]) =>
    <section className={styles.story} key={slug}>
      <img loading="lazy" alt="" src={image} />
      <div><small>{genre} · {date} · 10 min read</small>
        <h3>{title}</h3><p>{summary}</p>
        <Link to={'/articles/'+slug+'/'}>Read {title}</Link> · <a href={'https://medium.com/@murali.kathirmani/'+slug+'-'+id}>Original on Medium ↗</a>
      </div>
    </section>);
}
