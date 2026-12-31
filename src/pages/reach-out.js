import Layout from '@theme/Layout';
import ReachOut from '../components/ReachOut';

export default function ContactPage() {
  return (
    <Layout title="Reach Out" description="Contact Murali Kathirmani about work, collaboration, or community building.">
      <main className="container">
        <ReachOut standalone />
      </main>
    </Layout>
  );
}
