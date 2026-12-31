import {useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './ReachOut.module.css';

const email = 'murali.kathirmani@gmail.com';

export default function ReachOut() {
  const [draft, setDraft] = useState('');
  const endpoint = useDocusaurusContext().siteConfig.customFields.contactEndpoint;
  const [status, setStatus] = useState('');
  const sending = status === 'Sending…';
  async function compose(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (endpoint) {
      setStatus('Sending…');
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(Object.fromEntries(data)),
          signal: AbortSignal.timeout(15000),
        });
        if (response.status === 204) {
          form.reset();
          setStatus('Thank you! Your message was accepted for delivery.');
        } else if (response.status === 429) {
          setStatus('Too many attempts. Please wait a minute and try again.');
        } else if (response.status === 400) {
          setStatus('Please check your name, email address and mobile number.');
        } else {
          throw new Error('Contact service unavailable');
        }
      } catch {
        setStatus('I couldn’t confirm delivery. Your text is still here. Please try again or email me directly.');
      }
      return;
    }
    const name = data.get('name').trim();
    const phone = data.get('mobile').trim();
    const reason = data.get('reason');
    const body = [
      'Hi Murali,', '', 'My name is ' + name + '.',
      'Reason for reaching out: ' + reason,
      ...(phone ? ['Mobile: ' + phone] : []),
      '', data.get('message').trim(),
    ].join('\r\n');
    setDraft(body);
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(reason) + '&body=' + encodeURIComponent(body);
  }

  return (
    <section id="reach-out" className={styles.contact}>
      <h2>Reach out to me</h2>
      <p>{endpoint ? 'Send me a message here. I’ll reply to your email address.' : 'Fill in your details, then review and send the draft in your email app.'}</p>
      <form onSubmit={compose} onChange={() => {setDraft(''); setStatus('');}}>
        <fieldset disabled={sending}>
        {endpoint && <>
          <input hidden name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        </>}
        <div className={styles.row}>
          <label>Name<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={100} /></label>
          <label>Mobile number (optional)<input type="tel" name="mobile" autoComplete="tel" maxLength={30} /></label>
        </div>
        <label>Reason for reaching out
          <select name="reason" required defaultValue="">
            <option value="" disabled>Select a reason</option>
            <option>Collaboration</option>
            <option>Work opportunity</option>
            <option>Building community</option>
          </select>
        </label>
        <label>Message (optional)<textarea name="message" rows={4} maxLength={600} /></label>
        <button type="submit" className="button button--primary">{endpoint ? (sending ? status : 'Send message') : 'Open email draft'}</button>
        </fieldset>
      </form>
      <div role="status">{status}</div>
      <p>Prefer to email directly? <a href={'mailto:' + email}>{email}</a></p>
      {draft && <div role="status">If your email app did not open, copy this draft into your email service:
        <textarea aria-label="Email draft" readOnly value={draft} rows={7} onFocus={e => e.target.select()} />
      </div>}
    </section>
  );
}
