import React from 'react';
import type { SiteBundle } from '../i18n';

interface PrintPocketCardProps {
  bundle: SiteBundle;
}

export const PrintPocketCard: React.FC<PrintPocketCardProps> = ({ bundle }) => {
  const { ui, emergencyContacts, esdPrinciples, bystander5ds } = bundle;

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
          <h1 style={{ fontSize: '17pt', margin: 0, fontWeight: 800 }}>
            {ui['pr.title']}
          </h1>
          <span style={{ fontSize: '9pt', fontFamily: 'monospace' }}>safety.samshady.dev</span>
        </div>

        <h2 style={{ fontSize: '12pt', margin: '0 0 6px 0', fontWeight: 700 }}>
          {ui['pr.s1']}
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
            marginBottom: '12px',
          }}
        >
          {emergencyContacts.map((c) => (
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
              {ui['pr.s2']}
            </h2>
            <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '9pt' }}>
              {esdPrinciples.map((item) => (
                <li key={item.title} style={{ marginBottom: '4px' }}>
                  <strong>{item.title}:</strong> {item.lead} {item.detail}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '11.5pt', margin: '0 0 6px 0', fontWeight: 700 }}>
              {ui['pr.s3']}
            </h2>
            <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '9pt' }}>
              {bystander5ds.map((item) => (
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
            <strong>{ui['pr.contacts']}</strong>
            <div style={{ marginTop: '6px' }}>1. {ui['pr.contactLine']} _______________________</div>
            <div style={{ marginTop: '6px' }}>2. {ui['pr.contactLine']} _______________________</div>
            <div style={{ marginTop: '6px' }}>{ui['pr.codeLine']} ______________</div>
          </div>
          <div>
            <strong>{ui['pr.travelTitle']}</strong>
            <div style={{ marginTop: '4px' }}>{ui['pr.travelBody']}</div>
          </div>
        </div>
      </div>
    </section>
  );
};
