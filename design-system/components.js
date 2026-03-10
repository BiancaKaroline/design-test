import React, { useState } from 'react';

// 1. Button
export const DSButton = ({ variant = 'primary', children, ...props }) => {
  const styles = {
    base: {
      padding: '0.6rem 1rem',
      borderRadius: '6px',
      border: '1px solid transparent',
      cursor: 'pointer',
      fontWeight: 600,
      transition: 'all 0.2s ease',
      minWidth: 'fit-content',
    },
    primary: {
      backgroundColor: '#005FCC',
      color: '#fff',
      borderColor: '#005FCC',
    },
    secondary: {
      backgroundColor: '#F5F5F5',
      color: '#1B1B1B',
      borderColor: '#D1D5DB',
    },
    danger: {
      backgroundColor: '#E53935',
      color: '#fff',
      borderColor: '#D32F2F',
    },
  };

  return (
    <button style={{ ...styles.base, ...styles[variant] }} {...props}>
      {children}
    </button>
  );
};

// 2. Text Input
export const DSTextInput = ({ label, value, onChange, placeholder, ...props }) => (
  <label style={{ display: 'block', marginBottom: '12px' }}>
    {label && <span style={{ display: 'block', marginBottom: '4px', fontWeight: 600 }}>{label}</span>}
    <input
      style={{
        width: '100%',
        padding: '0.55rem 0.75rem',
        fontSize: '1rem',
        borderRadius: '6px',
        border: '1px solid #D1D5DB',
      }}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      {...props}
    />
  </label>
);

// 3. Checkbox
export const DSCheckbox = ({ label, checked, onChange, ...props }) => (
  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem' }}>
    <input type="checkbox" checked={checked} onChange={onChange} {...props} />
    {label}
  </label>
);

// 4. Radio Button
export const DSRadio = ({ label, name, value, checked, onChange, ...props }) => (
  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem' }}>
    <input type="radio" name={name} value={value} checked={checked} onChange={onChange} {...props} />
    {label}
  </label>
);

// 5. Select
export const DSSelect = ({ label, value, onChange, options = [], ...props }) => (
  <label style={{ display: 'block', marginBottom: '12px' }}>
    {label && <span style={{ display: 'block', marginBottom: '4px', fontWeight: 600 }}>{label}</span>}
    <select
      style={{
        width: '100%',
        padding: '0.55rem 0.75rem',
        borderRadius: '6px',
        border: '1px solid #D1D5DB',
      }}
      value={value}
      onChange={onChange}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
);

// 6. Modal
export const DSModal = ({ open, onClose, title, children }) => {
  if (!open) return null;

  const backdropStyle = {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
    display: 'grid',
    placeItems: 'center',
    zIndex: 999,
  };

  const modalStyle = {
    width: 'min(95vw, 530px)',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
    padding: '1rem',
  };

  return (
    <div style={backdropStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(event) => event.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ fontSize: '1.1rem', border: 'none', background: 'transparent', cursor:'pointer' }}>✕</button>
        </div>
        <div style={{ marginTop: '1rem' }}>{children}</div>
      </div>
    </div>
  );
};

// 7. Card
export const DSCard = ({ title, children, footer }) => (
  <div style={{ border: '1px solid #E5E7EB', borderRadius: '12px', background: '#fff', boxShadow:'0 2px 8px rgba(0,0,0,0.05)', padding: '1rem' }}>
    {title && <h4 style={{ margin: '0 0 0.75rem', fontSize: '1.1rem' }}>{title}</h4>}
    <div>{children}</div>
    {footer && <div style={{ marginTop: '1rem', borderTop: '1px solid #E5E7EB', paddingTop: '0.75rem' }}>{footer}</div>}
  </div>
);

// 8. Avatar
export const DSAvatar = ({ src, alt = 'Avatar', size = 48, status }) => {
  const wrapper = {
    width: size,
    height: size,
    borderRadius: '999px',
    overflow: 'hidden',
    position: 'relative',
    display: 'inline-block',
    border: '1px solid #E2E8F0',
  };
  const statusStyle = {
    position: 'absolute',
    right: '-2px',
    bottom: '-2px',
    width: '0.8em',
    height: '0.8em',
    borderRadius: '50%',
    border: '2px solid #fff',
    backgroundColor: status === 'online' ? '#22C55E' : status === 'busy' ? '#EF4444' : '#94A3B8',
  };

  return (
    <div style={wrapper}>
      <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      {status && <span style={statusStyle} />}
    </div>
  );
};

// 9. Badge
export const DSBadge = ({ label, variant = 'info' }) => {
  const colors = {
    info: { backgroundColor: '#E0F2FE', color: '#0369A1' },
    success: { backgroundColor: '#DCFCE7', color: '#166534' },
    warning: { backgroundColor: '#FEF3C7', color: '#92400E' },
    danger: { backgroundColor: '#FEE2E2', color: '#B91C1C' },
  };

  return (
    <span style={{ display: 'inline-block', padding: '0.2rem 0.65rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', ...colors[variant] }}>
      {label}
    </span>
  );
};

// 10. Tabs
export const DSTabs = ({ tabs = [], activeTabId, onChange }) => {
  const active = tabs.find((tab) => tab.id === activeTabId) || tabs[0] || { id: null, content: null };

  return (
    <div>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={{
              background: active.id === tab.id ? '#0B74FB' : '#F3F4F6',
              color: active.id === tab.id ? '#fff' : '#1F2937',
              border: 'none',
              borderRadius: '8px',
              padding: '0.45rem 0.75rem',
              cursor: 'pointer',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div style={{ border: '1px solid #E5E7EB', borderRadius: '8px', padding: '0.95rem', background: '#fff' }}>
        {active.content}
      </div>
    </div>
  );
};
