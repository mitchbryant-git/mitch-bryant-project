"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import styles from "./PrecisionPublicHeader.module.css";

const icons = {
  up: <path d="M12 20V4m-6 6 6-6 6 6" />,
  down: <path d="M12 4v16m-6-6 6 6 6-6" />,
  diagonal: <path d="M7 17 17 7M7 7h10v10" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  share: <path d="M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2" />,
  reset: <path d="M3 10a9 9 0 1 1 2 8M3 3v7h7" />,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9 9a3 3 0 1 1 3 3v2m0 3h.01" /></>,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 10v6m0-9h.01" /></>,
  book: <path d="M12 6C8 3 4 4 3 5v15c4-2 7-2 9 0 2-2 5-2 9 0V5c-2-1-5-2-9 1Zm0 0v14" />,
  right: <path d="M4 12h16m-7-7 7 7-7 7" />,
};

function Icon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

export function PrecisionKey({ label, icon, href, hero = false, tone = "cream", iconOnly = false, blueIcon = false, className: extraClass, ...props }) {
  const className = [
    styles.key,
    hero && styles["hero-key"],
    hero && styles.theme,
    tone !== "cream" && styles[`face-${tone}`],
    iconOnly && styles["icon-only"],
    extraClass,
  ].filter(Boolean).join(" ");
  const text = <span className={styles["key-text"]}>{label}</span>;
  const well = icon ? <span className={`${styles.recess}${blueIcon ? ` ${styles["blue-icon"]}` : ""}`}>{typeof icon === "string" ? <Icon name={icon} /> : icon}</span> : null;
  const contents = hero ? <>{text}{well}</> : <>{well}{text}</>;
  return href
    ? <a className={className} href={href} aria-label={label} {...props}>{contents}</a>
    : <button className={className} type="button" aria-label={label} {...props}>{contents}</button>;
}

export function PrecisionQuietLink({ href, children }) {
  return <a className={`${styles.theme} ${styles.quiet}`} href={href}>{children}<Icon name="diagonal" /></a>;
}

const menuLinks = [
  { label: "Modules", href: "/#modules", icon: "layers", tone: "blue" },
  { label: "The method", href: "/#method", icon: "layers", tone: "mint" },
  { label: "Why ATN", href: "/#why", icon: "info", tone: "yellow" },
  { label: "About", href: "/about", icon: "info", tone: "pink" },
  { label: "Life after school", href: "/life-after-school", icon: "book", tone: "blue" },
];

function PublicMenu({ currentPage }) {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const close = () => dialog.current?.close();

  return (
    <>
      <PrecisionKey
        label="Menu" icon="menu" iconOnly aria-haspopup="dialog" aria-expanded={open}
        aria-controls={id} onClick={(event) => {
          trigger.current = event.currentTarget;
          dialog.current?.showModal();
          setOpen(true);
        }}
      />
      <dialog
        className={`${styles.dialog} ${styles.theme}`} id={id} ref={dialog}
        aria-labelledby={`${id}-title`}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
        onClose={() => { setOpen(false); trigger.current?.focus({ preventScroll: true }); }}
      >
        <div className={styles["dialog-shell"]}>
          <div className={styles["dialog-head"]}>
            <span className={styles["nav-icon"]}><Icon name="book" /></span>
            <h2 id={`${id}-title`}>Explore ATN</h2>
            <span className={styles.stripes} aria-hidden="true"><i /><i /><i /><i /></span>
            <PrecisionKey label="Close" icon="close" iconOnly onClick={close} />
          </div>
          <nav className={styles["dialog-body"]} aria-label="Explore ATN">
            <h3>Explore</h3>
            {menuLinks.map(({ label, href, icon, tone }) => (
              <a href={href} key={href} aria-current={href === `/${currentPage}` ? "page" : undefined} className={styles["nav-key"]} onClick={close}>
                <span className={`${styles["nav-icon"]} ${styles[`tone-${tone}`]}`}><Icon name={icon} /></span>
                <span>{label}</span><Icon name="right" />
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}

export function PrecisionPublicHeader({ variant = "home", currentPage, onShare, onReset, onHelp }) {
  const home = variant === "home";
  const number = variant === "number";

  return (
    <header className={`${styles.theme} ${styles.masthead}${number ? ` ${styles.sticky}` : ""}`} data-atn-masthead={variant}>
      <div className={styles["masthead-inner"]}>
        <Link className={styles.brand} href="/" aria-label="All That's Next homepage">
          <Image src="/assets/brand/atn-phase1-approved-lockup.png" unoptimized alt="All That's Next" width={650} height={113} priority />
        </Link>
        {home && (
          <nav className={styles["desktop-nav"]} aria-label="Homepage navigation">
            {menuLinks.slice(0, 3).map(({href, label}) => <a key={href} href={href}>{label}</a>)}
          </nav>
        )}
        <div className={styles.actions}>
          {number ? (
            <>
              <PrecisionKey label="Share" icon="share" blueIcon onClick={onShare} />
              <PrecisionKey label="Reset" icon="reset" onClick={onReset} />
              <PrecisionKey label="Help" icon="help" onClick={onHelp} />
            </>
          ) : (
            <>
              {!home && <PrecisionKey label="Tools" icon="layers" href="/#modules" />}
              <PublicMenu currentPage={currentPage} />
            </>
          )}
        </div>
      </div>
    </header>
  );
}
