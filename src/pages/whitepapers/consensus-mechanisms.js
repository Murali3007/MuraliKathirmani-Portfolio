import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function ConsensusWhitepaper() {
  const pdf = useBaseUrl('/whitepapers/consensus-mechanisms.pdf');
  const title = 'Consensus Mechanisms in Blockchain Networks';
  return (
    <Layout title={title} description="A technical comparison of Proof of Work, Proof of Stake, and Delegated Proof of Stake.">
      <main className="container margin-vert--lg" style={{maxWidth: 960}}>
        <p>Technical whitepaper · Version 1.0 · 12 April 2026 · 9 pages</p>
        <h1>{title}</h1>
        <p>
          How do blockchain networks agree on which transactions are valid?
          This paper compares Proof of Work (PoW), Proof of Stake (PoS), and
          Delegated Proof of Stake (DPoS) across security, throughput, energy
          use, and governance. It also outlines how to choose a mechanism for
          an enterprise deployment.
        </p>
        <p>
          <a className="button button--primary margin-right--md" href={pdf} download>
            Download PDF
          </a>
          <a href={pdf} target="_blank" rel="noopener noreferrer">Open PDF in a new tab</a>
        </p>
        <iframe title={title} src={pdf + '#view=FitH'} width="100%"
          style={{height: '80vh', border: '1px solid var(--doc-card-border)'}} />
      </main>
    </Layout>
  );
}
