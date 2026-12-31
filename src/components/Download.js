import {useRef, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './Download.module.css';

export default function Download({file}) {
  const dialog = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const {contactEndpoint} = useDocusaurusContext().siteConfig.customFields;
  const endpoint = new URL('/download', contactEndpoint || 'https://murali-portfolio-contact.murali-kathirmani.workers.dev');
  const resume = file === 'resume';

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = data.get('email').trim();
    const reason = data.get('reason').trim();
    if (!reason) return setError('Please enter a reason for downloading.');
    setError('');
    setBusy(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({file, email, reason}),
      });
      if (response.status === 400) return setError('Check your email address and enter a reason.');
      if (response.status === 429) return setError('Please wait a minute before trying again.');
      if (!response.ok || response.headers.get('Content-Type') !== 'application/pdf') throw new Error();
      const blob = await response.blob();
      if (!dialog.current?.open) return;
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = resume ? 'Murali-Kathirmani-Resume.pdf' : 'consensus-mechanisms.pdf';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      dialog.current.close();
      form.reset();
    } catch {
      setError('The download could not start. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button className="button button--primary margin-right--md" disabled={busy}
        onClick={() => {setError(''); dialog.current.showModal();}}>
        {resume ? 'Download resume (PDF)' : 'Download PDF'}
      </button>
      <dialog ref={dialog} aria-labelledby="download-title" className={styles.dialog}>
        <form onSubmit={submit}>
          <h2 id="download-title">{resume ? 'Download resume' : 'Download whitepaper'}</h2>
          <p>Both fields are required. Your details are checked for this download only.</p>
          <label>Email address
            <input type="email" name="email" autoComplete="email" required maxLength={254}
              pattern=".+@.+[.].+" placeholder="you@example.com" />
          </label>
          <label>Reason for download
            <textarea name="reason" rows={3} required maxLength={300}
              placeholder="Briefly describe how you plan to use this document." />
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="button button--primary margin-right--md" disabled={busy}>
            {busy ? 'Preparing PDF…' : 'Download PDF'}
          </button>
          <button type="button" className="button button--secondary" onClick={() => dialog.current.close()}>Cancel</button>
        </form>
      </dialog>
    </>
  );
}
