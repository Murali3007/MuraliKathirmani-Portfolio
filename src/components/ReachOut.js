import {useState} from 'react';
import styles from './ReachOut.module.css';

const email = 'murali.kathirmani@gmail.com';

export default function ReachOut() {
  const [draft, setDraft] = useState('');
  function compose(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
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
      <p>Fill in your details, then review and send the draft in your email app.</p>
      <form onSubmit={compose} onChange={() => setDraft('')}>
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
        <button type="submit" className="button button--primary">Open email draft</button>
      </form>
      <p>Prefer to email directly? <a href={'mailto:' + email}>{email}</a></p>
      {draft && <div role="status">If your email app did not open, copy this draft into your email service:
        <textarea aria-label="Email draft" readOnly value={draft} rows={7} onFocus={e => e.target.select()} />
      </div>}
    </section>
  );
}
