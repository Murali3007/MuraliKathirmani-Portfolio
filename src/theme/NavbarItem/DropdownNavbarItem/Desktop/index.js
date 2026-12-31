import {useEffect, useId, useRef, useState} from 'react';
import NavbarItem from '@theme/NavbarItem';

export default function DesktopDropdown({items, label, position, className = ''}) {
  const [open, setOpen] = useState(false);
  const container = useRef(null);
  const trigger = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!open) return undefined;
    function dismiss(event) {
      if (!container.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  return (
    <div ref={container}
      className={'navbar__item dropdown' + (open ? ' dropdown--show' : '') +
        (position === 'right' ? ' dropdown--right' : '')}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          trigger.current.focus();
        }
      }}>
      <button ref={trigger} type="button" className={'clean-btn navbar__link ' + className}
        aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {label}
      </button>
      <ul id={id} hidden={!open} className="dropdown__menu"
        onClick={event => {if (event.target.closest('a')) setOpen(false);}}>
        {items.map(item => (
          <NavbarItem key={item.to || item.href || item.label} isDropdownItem
            activeClassName="dropdown__link--active" {...item} />
        ))}
      </ul>
    </div>
  );
}
