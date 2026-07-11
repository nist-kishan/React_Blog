import { useReducer, useState } from 'react';
import SpatialCard from '../components/ui/SpatialCard';
import PageHero from '../components/ui/PageHero';
import { avatarClass, fieldClass, labelClass, messageBoxClass, pageStackClass, primaryButtonClass } from '../constants/theme';

const initialForm = { name: '', email: '', message: '' };

function contactReducer(state, action) {
  switch (action.type) {
    case 'UPDATE':
      return { ...state, [action.field]: action.value };
    case 'RESET':
      return initialForm;
    default:
      return state;
  }
}

export default function Contact() {
  const [form, dispatch] = useReducer(contactReducer, initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    dispatch({ type: 'RESET' });
  };

  return (
    <div className={pageStackClass}>
      <PageHero
        eyebrow="Get in touch"
        title="We read every message."
        description="Share feedback, report an issue, or say hello. This form uses a React reducer for controlled fields."
      />

      <SpatialCard className="mx-auto w-full max-w-3xl p-8 sm:p-10">
        <div className={`mx-auto mb-8 h-36 w-36 ${avatarClass} bg-[url('/images/contact_icon.jpeg')] bg-cover bg-center`} />
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2">
            <span className={labelClass}>Full Name</span>
            <input
              className={fieldClass}
              type="text"
              placeholder="Your full name"
              value={form.name}
              onChange={(event) => dispatch({ type: 'UPDATE', field: 'name', value: event.target.value })}
              required
            />
          </label>

          <label className="grid gap-2">
            <span className={labelClass}>Email</span>
            <input
              className={fieldClass}
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={(event) => dispatch({ type: 'UPDATE', field: 'email', value: event.target.value })}
              required
            />
          </label>

          <label className="grid gap-2">
            <span className={labelClass}>Message</span>
            <textarea
              className={`${fieldClass} min-h-32 py-3`}
              rows="4"
              placeholder="Your message"
              value={form.message}
              onChange={(event) => dispatch({ type: 'UPDATE', field: 'message', value: event.target.value })}
              required
            />
          </label>

          {submitted && (
            <p className={messageBoxClass}>
              Message captured locally for this demo. Connect a backend to deliver it.
            </p>
          )}

          <button className={primaryButtonClass} type="submit">Send</button>
        </form>
      </SpatialCard>
    </div>
  );
}
