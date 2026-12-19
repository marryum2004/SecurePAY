import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const Icon = ({ name, size = 20 }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    wallet: <><path d="M4 7.5V6a3 3 0 0 1 3-3h10v4"/><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M16 12h5v4h-5a2 2 0 0 1 0-4Z"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/><path d="M6 15h4"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m7 16 4-4 3 2 5-6"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2H9.8V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3.8 14h-.2V9.8h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V3h5.2v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2V14h-.2a1.7 1.7 0 0 0-1.6 1Z"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    down: <><path d="M12 4v16"/><path d="m18 14-6 6-6-6"/></>,
    up: <><path d="M12 20V4"/><path d="m6 10 6-6 6 6"/></>,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};

const initialTransactions = [
  { name: 'Netflix', meta: 'Entertainment · Today', amount: '-$18.99', icon: 'N', tone: 'red' },
  { name: 'Hoor-ul-Ein', meta: 'Transfer · Today', amount: '+$240.00', icon: 'H', tone: 'mint' },
  { name: 'Apple Store', meta: 'Shopping · Yesterday', amount: '-$129.00', icon: 'A', tone: 'dark' },
  { name: 'Salary deposit', meta: 'Income · Dec 16', amount: '+$3,850.00', icon: 'S', tone: 'blue' },
];

function App() {
  const [active, setActive] = useState('Overview');
  const [period, setPeriod] = useState('Month');
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState('');
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [balance, setBalance] = useState(() => Number(localStorage.getItem('securepay-balance')) || 12840.50);
  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('securepay-transactions')) || initialTransactions;
    } catch {
      return initialTransactions;
    }
  });
  const [cardLastFour, setCardLastFour] = useState(() => localStorage.getItem('securepay-card') || '4829');
  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('securepay-profile')) || {
        name: 'Marryum Afzaal',
        email: 'marryum@securepay.com',
      };
    } catch {
      return { name: 'Marryum Afzaal', email: 'marryum@securepay.com' };
    }
  });
  const [profileDraft, setProfileDraft] = useState(profile);
  const [preferences, setPreferences] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('securepay-preferences')) || {
        twoFactor: true,
        paymentAlerts: true,
        productUpdates: false,
      };
    } catch {
      return { twoFactor: true, paymentAlerts: true, productUpdates: false };
    }
  });

  React.useEffect(() => localStorage.setItem('securepay-balance', String(balance)), [balance]);
  React.useEffect(() => localStorage.setItem('securepay-transactions', JSON.stringify(transactions)), [transactions]);
  React.useEffect(() => localStorage.setItem('securepay-card', cardLastFour), [cardLastFour]);
  React.useEffect(() => localStorage.setItem('securepay-profile', JSON.stringify(profile)), [profile]);
  React.useEffect(() => localStorage.setItem('securepay-preferences', JSON.stringify(preferences)), [preferences]);

  const nav = [
    ['Overview', 'grid'], ['My wallet', 'wallet'], ['Transfers', 'send'],
    ['Cards', 'card'], ['Analytics', 'chart'], ['Settings', 'settings'],
  ];

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2800);
  };

  const saveProfile = (event) => {
    event.preventDefault();
    const name = profileDraft.name.trim();
    const email = profileDraft.email.trim();
    if (!name || !email) {
      showNotice('Name and email are required');
      return;
    }
    setProfile({ name, email });
    showNotice('Profile saved');
  };

  const togglePreference = (key) => {
    setPreferences((current) => ({ ...current, [key]: !current[key] }));
  };

  const submitTransfer = (event) => {
    event.preventDefault();
    if (modal === 'addcard') {
      const nextCard = String(Math.floor(1000 + Math.random() * 9000));
      setCardLastFour(nextCard);
      showNotice(`New card ending in ${nextCard} added`);
      setModal(null);
      return;
    }

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      showNotice('Enter a valid amount');
      return;
    }

    if (modal === 'send') {
      if (!recipient) return;
      if (numericAmount > balance) {
        showNotice('Insufficient balance');
        return;
      }
      setBalance((current) => current - numericAmount);
      setTransactions((current) => [{
        name: recipient,
        meta: 'SecurePAY transfer · Just now',
        amount: `-$${numericAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        icon: recipient.trim().charAt(0).toUpperCase(),
        tone: 'mint',
      }, ...current]);
      showNotice(`$${numericAmount.toFixed(2)} sent to ${recipient}`);
    } else if (modal === 'add') {
      setBalance((current) => current + numericAmount);
      setTransactions((current) => [{
        name: 'Money added',
        meta: 'Wallet deposit · Just now',
        amount: `+$${numericAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        icon: '+',
        tone: 'blue',
      }, ...current]);
      showNotice(`$${numericAmount.toFixed(2)} added to wallet`);
    }

    setModal(null);
    setRecipient('');
    setAmount('');
  };

  const pageTitles = {
    Overview: 'Good morning, Marryum',
    'My wallet': 'Your wallet',
    Transfers: 'Money transfers',
    Cards: 'Your cards',
    Analytics: 'Spending analytics',
    Settings: 'Account settings',
  };

  const actionCards = {
    'My wallet': [
      ['Available balance', `$${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 'USD wallet'],
      ['Pending', '$340.00', '2 payments'],
      ['Rewards', '$128.40', 'Cashback balance'],
    ],
    Transfers: [
      ['Sent this month', '$1,284.20', 'Across 14 transfers'],
      ['Received this month', '$4,090.00', 'Across 8 payments'],
      ['Upcoming', '$240.00', '1 scheduled transfer'],
    ],
    Cards: [
      ['SecurePAY Debit', `•••• ${cardLastFour}`, 'Active'],
      ['Virtual Card', '•••• 1173', 'Active'],
      ['Frozen Card', '•••• 9041', 'Frozen'],
    ],
    Analytics: [
      ['Total income', '$5,420.00', '+8.2% this month'],
      ['Total spending', '$2,180.40', '-3.1% this month'],
      ['Savings', '$3,239.60', '59.7% of income'],
    ],
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => setActive('Overview')} aria-label="SecurePAY home">
          <span className="brand-mark"><span>S</span></span>
          <span>SecurePAY</span>
        </button>

        <nav className="main-nav" aria-label="Main navigation">
          <p className="nav-label">Workspace</p>
          {nav.map(([label, icon]) => (
            <button key={label} aria-label={label} className={active === label ? 'nav-item active' : 'nav-item'} onClick={() => setActive(label)}>
              <Icon name={icon} /><span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">{profile.name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase()}</div>
            <div><strong>{profile.name}</strong><span>Customer</span></div>
            <Icon name="dots" size={18}/>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Friday, 19 December</p>
            <h1>{active === 'Overview' ? `Good morning, ${profile.name.split(' ')[0]}` : pageTitles[active]}</h1>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Notifications" onClick={() => showNotice('You have 3 new notifications')}><Icon name="bell"/></button>
            <button className="send-button" onClick={() => setModal('send')}><Icon name="plus" size={18}/><span>Send money</span></button>
          </div>
        </header>

        {active === 'Overview' ? (
        <section className="dashboard">
          <div className="left-column">
            <article className="balance-card">
              <div className="balance-head">
                <div>
                  <p>Total balance <span className="hidden-dot"></span></p>
                  <h2>${Math.floor(balance).toLocaleString()}<span>.{(balance % 1).toFixed(2).slice(2)}</span></h2>
                </div>
                <button className="more-button" aria-label="More balance options"><Icon name="dots"/></button>
              </div>
              <div className="balance-foot">
                <div className="growth"><span><Icon name="up" size={14}/> 8.2%</span><small>vs last month</small></div>
                <button onClick={() => setModal('add')}><Icon name="plus" size={16}/> Add money</button>
              </div>
            </article>

            <article className="activity-card panel">
              <div className="panel-head">
                <div><p className="section-kicker">Cash flow</p><h3>Activity</h3></div>
                <div className="period-control">
                  {['Week', 'Month', 'Year'].map(item => <button key={item} className={period === item ? 'selected' : ''} onClick={() => setPeriod(item)}>{item}</button>)}
                </div>
              </div>
              <div className="chart-wrap">
                <div className="chart-labels"><span>$6k</span><span>$4k</span><span>$2k</span><span>$0</span></div>
                <div className="chart">
                  <div className="grid-line l1"></div><div className="grid-line l2"></div><div className="grid-line l3"></div>
                  <svg viewBox="0 0 620 190" preserveAspectRatio="none" role="img" aria-label="Income and expenses chart">
                    <defs>
                      <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#9dc5b5" stopOpacity=".42"/>
                        <stop offset="100%" stopColor="#9dc5b5" stopOpacity=".03"/>
                      </linearGradient>
                    </defs>
                    <path d="M0 150 C70 135, 90 110, 145 118 C200 126, 210 68, 270 82 C330 96, 345 42, 405 58 C465 74, 500 20, 620 34 L620 190 L0 190Z" fill="url(#incomeFill)"/>
                    <path d="M0 150 C70 135, 90 110, 145 118 C200 126, 210 68, 270 82 C330 96, 345 42, 405 58 C465 74, 500 20, 620 34" fill="none" stroke="#477c69" strokeWidth="3"/>
                    <path d="M0 168 C75 155, 105 172, 155 148 C205 124, 245 160, 300 138 C355 116, 385 145, 440 126 C500 106, 550 130, 620 112" fill="none" stroke="#c9cbc6" strokeWidth="2" strokeDasharray="5 7"/>
                  </svg>
                  <div className="chart-tooltip"><b>$5,420</b><span>Dec 12</span></div>
                  <div className="chart-dates"><span>Dec 1</span><span>Dec 5</span><span>Dec 10</span><span>Dec 15</span><span>Dec 20</span><span>Dec 25</span></div>
                </div>
              </div>
            </article>

            <article className="transactions panel">
              <div className="panel-head">
                <div><p className="section-kicker">Latest</p><h3>Transactions</h3></div>
                <button className="text-button" onClick={() => setActive('Transfers')}>View all <Icon name="arrow" size={16}/></button>
              </div>
              <div className="transaction-list">
                {transactions.map((item) => (
                  <button className="transaction" key={item.name} onClick={() => showNotice(`${item.name} transaction details opened`)}>
                    <span className={`transaction-icon ${item.tone}`}>{item.icon}</span>
                    <span className="transaction-name"><strong>{item.name}</strong><small>{item.meta}</small></span>
                    <strong className={item.amount.startsWith('+') ? 'amount positive' : 'amount'}>{item.amount}</strong>
                  </button>
                ))}
              </div>
            </article>
          </div>

          <div className="right-column">
            <article className="card-panel panel">
              <div className="panel-head">
                <div><p className="section-kicker">My wallet</p><h3>Payment card</h3></div>
                <button className="more-button" onClick={() => showNotice('Card options opened')}><Icon name="dots"/></button>
              </div>
              <div className="bank-card">
                <div className="bank-card-head"><span className="mini-brand">S</span><span className="contactless">)))</span></div>
                <div className="card-number"><span>••••</span><span>••••</span><span>••••</span><b>{cardLastFour}</b></div>
                <div className="card-bottom"><div><small>CARD HOLDER</small><strong>MARRYUM AFZAAL</strong></div><div><small>EXPIRES</small><strong>09/29</strong></div><div className="mastercard"><i></i><i></i></div></div>
              </div>
              <div className="card-actions">
                <button onClick={() => showNotice('Card details are private')}><Icon name="wallet" size={18}/><span>Details</span></button>
                <button onClick={() => setModal('addcard')}><Icon name="plus" size={18}/><span>Add card</span></button>
              </div>
            </article>

            <article className="quick-panel panel">
              <div className="panel-head"><div><p className="section-kicker">Shortcut</p><h3>Quick transfer</h3></div></div>
              <div className="contacts">
                <button className="contact add" onClick={() => setModal('send')}><span><Icon name="plus"/></span><small>New</small></button>
                {[
                  ['H', 'Hoor'],
                  ['M', 'Marryum'],
                  ['A', 'Areeba'],
                ].map(([initial, name]) => (
                  <button className="contact" key={name} onClick={() => { setRecipient(name); setModal('send'); }}>
                    <span className={`contact-avatar c${initial}`}>{initial}</span><small>{name}</small>
                  </button>
                ))}
              </div>
              <button className="transfer-wide" onClick={() => setModal('send')}>Transfer money <Icon name="arrow" size={17}/></button>
            </article>

            <article className="security-panel">
              <span className="security-icon"><Icon name="shield" size={21}/></span>
              <div><strong>Account protected</strong><small>Last security check: today</small></div>
              <button onClick={() => showNotice('Security dashboard opened')}><Icon name="arrow" size={17}/></button>
            </article>
          </div>
        </section>
        ) : (
          <section className="detail-page">
            <article className="detail-hero">
              <div>
                <p className="section-kicker">{active}</p>
                <h2>{active === 'Cards' ? 'Payment methods' : active === 'Settings' ? 'Manage your account' : 'Account overview'}</h2>
              </div>
              {active === 'Settings' ? <span className="save-hint">Preferences save automatically</span> : (
                <button onClick={() => active === 'Cards' ? setModal('addcard') : setModal('send')}>
                  {active === 'Cards' ? <><Icon name="plus" size={17}/> Add card</> : <><Icon name="send" size={17}/> New action</>}
                </button>
              )}
            </article>
            {active === 'Settings' ? (
              <div className="settings-layout">
                <form className="settings-section panel" onSubmit={saveProfile}>
                  <div className="settings-section-head">
                    <div><p className="section-kicker">Personal details</p><h3>Profile information</h3></div>
                    <span className="settings-avatar">{profile.name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase()}</span>
                  </div>
                  <label className="settings-field">Full name
                    <input value={profileDraft.name} onChange={(event) => setProfileDraft(current => ({ ...current, name: event.target.value }))} autoComplete="name" required />
                  </label>
                  <label className="settings-field">Email address
                    <input type="email" value={profileDraft.email} onChange={(event) => setProfileDraft(current => ({ ...current, email: event.target.value }))} autoComplete="email" required />
                  </label>
                  <button className="settings-save" type="submit">Save profile</button>
                </form>

                <section className="settings-section panel">
                  <div className="settings-section-head">
                    <div><p className="section-kicker">Preferences</p><h3>Security & notifications</h3></div>
                    <span className="settings-shield"><Icon name="shield" size={19}/></span>
                  </div>
                  {[
                    ['twoFactor', 'Two-factor authentication', 'Add an extra step when signing in'],
                    ['paymentAlerts', 'Payment notifications', 'Get notified about transfers and card activity'],
                    ['productUpdates', 'Product updates', 'Occasional news and feature announcements'],
                  ].map(([key, title, description]) => (
                    <label className="preference-row" key={key}>
                      <span><strong>{title}</strong><small>{description}</small></span>
                      <input type="checkbox" checked={preferences[key]} onChange={() => togglePreference(key)} />
                    </label>
                  ))}
                </section>
              </div>
            ) : (
              <div className="detail-grid">
                {(actionCards[active] || []).map(([title, value, meta]) => (
                  <button className="detail-card" key={title} onClick={() => showNotice(`${title}: ${value}`)}>
                    <span>{title}</span>
                    <strong>{value}</strong>
                    <small>{meta}</small>
                    <Icon name="arrow" size={16}/>
                  </button>
                ))}
              </div>
            )}
            {active === 'Transfers' && (
              <article className="detail-transfers panel">
                <div className="panel-head"><div><p className="section-kicker">Recent</p><h3>Transfer history</h3></div></div>
                {transactions.map((item) => (
                  <button className="transaction" key={item.name} onClick={() => showNotice(`${item.name} transaction details opened`)}>
                    <span className={`transaction-icon ${item.tone}`}>{item.icon}</span>
                    <span className="transaction-name"><strong>{item.name}</strong><small>{item.meta}</small></span>
                    <strong className={item.amount.startsWith('+') ? 'amount positive' : 'amount'}>{item.amount}</strong>
                  </button>
                ))}
              </article>
            )}
          </section>
        )}
      </main>

      {modal && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setModal(null)}>
          <form className="modal" onSubmit={submitTransfer}>
            <div className="modal-head">
              <div><p className="section-kicker">{modal === 'send' ? 'Payment' : modal === 'addcard' ? 'Card' : 'Wallet'}</p><h3>{modal === 'send' ? 'Send money' : modal === 'addcard' ? 'Add a new card' : 'Add money'}</h3></div>
              <button type="button" className="close-button" onClick={() => setModal(null)}>×</button>
            </div>
            {modal === 'send' ? (
              <>
                <label>Recipient<input value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="Name or SecurePAY ID" required /></label>
                <label>Amount<div className="amount-input"><span>$</span><input value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" inputMode="decimal" required /></div></label>
                <label>Note<input placeholder="What's this for?" /></label>
              </>
            ) : modal === 'addcard' ? (
              <label>Card nickname<input value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="Personal card" required /></label>
            ) : (
              <label>Amount<div className="amount-input"><span>$</span><input value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" inputMode="decimal" required /></div></label>
            )}
            <button className="modal-submit" type="submit">{modal === 'send' ? 'Continue transfer' : modal === 'addcard' ? 'Create new card' : 'Add to wallet'} <Icon name="arrow" size={18}/></button>
          </form>
        </div>
      )}
      {notice && <div className="toast">{notice}</div>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
);
