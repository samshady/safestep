import React from 'react';
import { EMERGENCY_CONTACTS, ESD_PRINCIPLES, BYSTANDER_5DS } from '../data/emergency';

export const PrintPocketCard: React.FC = () => {
  return (
    <section className="print-only" aria-label="Printable one-page safety pocket card">
      <div style={{ border: '2px solid #1e1e2e', borderRadius: '10px', padding: '16px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            borderBottom: '1px solid #9ca0b0',
            paddingBottom: '8px',
            marginBottom: '12px',
          }}
        >
          <h1 style={{ fontSize: '18pt', margin: 0, fontWeight: 800 }}>
            SafeStep: Personal Safety Pocket Reference (Germany)
          </h1>
          <span style={{ fontSize: '9pt', fontFamily: 'monospace' }}>safety.samshady.dev</span>
        </div>

        <h2 style={{ fontSize: '12pt', margin: '0 0 6px 0', fontWeight: 700 }}>
          1. Essential Numbers & Silent Help
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
            marginBottom: '12px',
          }}
        >
          {EMERGENCY_CONTACTS.map((c) => (
            <div
              key={c.id}
              style={{
                border: '1px solid #ccd0da',
                borderRadius: '6px',
                padding: '6px 8px',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '10pt' }}>
                {c.name}: <span style={{ fontFamily: 'monospace' }}>{c.number}</span>
              </div>
              <div style={{ fontSize: '8.5pt', color: '#4c4f69' }}>{c.availability}</div>
              <div style={{ fontSize: '8.5pt', marginTop: '2px' }}>{c.summary}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            marginBottom: '12px',
          }}
        >
          <div>
            <h2 style={{ fontSize: '11.5pt', margin: '0 0 6px 0', fontWeight: 700 }}>
              2. In-the-Moment Principles (ESD)
            </h2>
            <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '9pt' }}>
              {ESD_PRINCIPLES.map((item) => (
                <li key={item.title} style={{ marginBottom: '4px' }}>
                  <strong>{item.title}:</strong> {item.lead} {item.detail}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '11.5pt', margin: '0 0 6px 0', fontWeight: 700 }}>
              3. Helping Someone Else (The 5Ds)
            </h2>
            <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '9pt' }}>
              {BYSTANDER_5DS.map((item) => (
                <li key={item.title} style={{ marginBottom: '4px' }}>
                  <strong>{item.title}:</strong> {item.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid #9ca0b0',
            paddingTop: '10px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            fontSize: '9pt',
          }}
        >
          <div>
            <strong>My Trusted Contacts (fill in by hand):</strong>
            <div style={{ marginTop: '6px' }}>1. Name / Phone: ________________________________</div>
            <div style={{ marginTop: '6px' }}>2. Name / Phone: ________________________________</div>
            <div style={{ marginTop: '6px' }}>Code word ("call me with an excuse"): ______________</div>
          </div>
          <div>
            <strong>Quick German Travel & Law Reminder:</strong>
            <div style={{ marginTop: '4px' }}>
              Personal alarms, torches, and door wedges are legal across Europe and on flights.
              Pepper / animal-defence sprays are banned on Lufthansa flights and illegal in NL, BE, UK, and DK.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
