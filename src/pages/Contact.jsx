import { useEffect } from 'react';
import { Mail01, MessageChatCircle, Send01 } from '@untitledui/icons';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { CONTACT_INFO } from '../data/content';
import './pages.css';
import './Contact.css';

function validate(contact) {
  if (!contact.name.trim()) return 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) return 'Please enter a valid email.';
  if (contact.message.trim().length < 10) return 'Message should be at least 10 characters.';
  return '';
}

export default function Contact() {
  const { contact, dispatchContact } = useApp();

  useEffect(() => {
    return () => dispatchContact({ type: 'RESET' });
  }, [dispatchContact]);

  const onSubmit = (event) => {
    event.preventDefault();
    const error = validate(contact);
    if (error) {
      dispatchContact({ type: 'SUBMIT_ERROR', error });
      return;
    }

    dispatchContact({ type: 'SUBMIT_START' });

    window.setTimeout(() => {
      dispatchContact({ type: 'SUBMIT_SUCCESS' });
    }, 650);
  };

  return (
    <div className="page-shell">
      <header className="page-hero container">
        <p className="eyebrow">Contact</p>
        <h1>Let&apos;s build purpose together</h1>
        <p className="lead">{CONTACT_INFO.tagline}</p>
      </header>

      <Section tight>
        <div className="contact">
          <aside className="contact__aside">
            <div className="contact__chip">
              <MessageChatCircle width={20} height={20} aria-hidden="true" />
              <span>We read every message</span>
            </div>
            <h2>Reach the team</h2>
            <p>
              Partnerships, press, community initiatives, or product questions—we&apos;d love to hear
              from you.
            </p>
            <a className="contact__mail" href={`mailto:${CONTACT_INFO.email}`}>
              <Mail01 width={18} height={18} />
              {CONTACT_INFO.email}
            </a>
          </aside>

          <form className="contact__form" onSubmit={onSubmit} noValidate>
            <label>
              Name
              <input
                name="name"
                autoComplete="name"
                value={contact.name}
                onChange={(e) =>
                  dispatchContact({ type: 'FIELD', field: 'name', value: e.target.value })
                }
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={contact.email}
                onChange={(e) =>
                  dispatchContact({ type: 'FIELD', field: 'email', value: e.target.value })
                }
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={6}
                value={contact.message}
                onChange={(e) =>
                  dispatchContact({ type: 'FIELD', field: 'message', value: e.target.value })
                }
              />
            </label>

            {contact.error && <p className="contact__error">{contact.error}</p>}
            {contact.status === 'success' && (
              <p className="contact__success" role="status">
                Thank you—your message is ready. Email us directly or we&apos;ll be in touch soon.
              </p>
            )}

            <Button type="submit" disabled={contact.status === 'submitting'}>
              <Send01 width={18} height={18} />
              {contact.status === 'submitting' ? 'Sending…' : 'Send message'}
            </Button>
          </form>
        </div>
      </Section>
    </div>
  );
}
