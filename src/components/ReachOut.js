import {useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './ReachOut.module.css';

const email = 'murali.kathirmani@gmail.com';
const worker = 'https://murali-portfolio-contact.murali-kathirmani.workers.dev/contact';

export default function ReachOut({standalone = false}) {
  const Heading = standalone ? 'h1' : 'h3';
  const endpoint = useDocusaurusContext().siteConfig.customFields.contactEndpoint || worker;
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  async function send(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    setSending(true);
    setError('');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: data.get('name').trim(),
          email: data.get('email').trim(),
          mobile: data.get('mobile').trim().replace(/\s+/g, ' '),
          reason,
          customReason: data.get('customReason')?.trim(),
          message: data.get('message').trim(),
          website: data.get('website'),
        }),
        signal: controller.signal,
      });
      if (response.status === 204) {
        form.reset();
        setReason('');
        setSent(true);
      } else if (response.status === 429) {
        setError('Too many attempts. Please wait a minute and try again.');
      } else if (response.status === 400) {
        setError('Please check your name, email address and mobile number.');
      } else {
        setError('Your message could not be sent. Please try again or email me directly.');
      }
    } catch {
      setError('Sending could not be confirmed. Please check your connection or email me directly.');
    } finally {
      clearTimeout(timer);
      setSending(false);
    }
  }

  return (
    <section id="reach-out" className={styles.contact}>
      <Heading>{standalone ? 'Let’s work together.' : 'Reach out to me'}</Heading>
      {standalone && <>
        <p>For writing roles, project enquiries or feedback, email <a href={'mailto:' + email}>{email}</a> or use the form below.</p>
        <p><a href="https://www.linkedin.com/in/murali-kathirmani/">LinkedIn</a> · <a href="https://github.com/Murali3007">GitHub</a></p>
      </>}
      <form onSubmit={send} onChange={() => {setSent(false); setError('');}}>
        <fieldset disabled={sending}>
          <input type="hidden" name="website" defaultValue="" />
          <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <div className={styles.row}>
            <label>Name<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={100} /></label>
            <label>Mobile number (optional)<input type="tel" name="mobile" autoComplete="tel" maxLength={30} /></label>
          </div>
          <label>Reason for reaching out
            <select name="reason" required value={reason} onChange={event => setReason(event.target.value)}>
              <option value="" disabled>Select a reason</option>
              <option>Professional collaboration</option>
              <option>Employment opportunity</option>
              <option>Community engagement</option>
              <option>Portfolio feedback</option>
              <option>Other</option>
            </select>
          </label>
          {reason === 'Other' && (
            <label>Your reason
              <input name="customReason" required pattern=".*\S.*" maxLength={100} placeholder="Enter your reason for reaching out" />
            </label>
          )}
          <label>Message (optional)
            <textarea name="message" rows={4} maxLength={600} placeholder="Write a short note about why you’d like to connect." />
          </label>
          <button type="submit" className="button button--primary">{sending ? 'Sending…' : 'Send message'}</button>
        </fieldset>
        <div role="status" aria-live="polite">
          {sent && <p className={styles.success}>✓ Thank you! Your message has been sent to Murali.</p>}
        </div>
        {error && <p className={styles.error} role="alert">{error}</p>}
      </form>
      {!standalone && <p>Prefer to email directly? <a href={'mailto:' + email}>{email}</a></p>}
    </section>
  );
}
