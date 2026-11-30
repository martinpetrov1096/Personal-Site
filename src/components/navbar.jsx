import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import styled from "styled-components";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { useScrolledPast } from "../hooks";
import { mq } from "../styles/global";

const NavBar = ({ sections, active }) => {
  const scrolled = useScrolledPast(0.05);
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState(null);
  const linkRefs = useRef({});

  // Slide the highlight pill under the active link.
  const measure = useCallback(() => {
    const el = linkRefs.current[active];
    if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
  }, [active]);

  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const activeLabel = sections.find((s) => s.id === active)?.label;

  return (
    <Nav $scrolled={scrolled || menuOpen} $menuOpen={menuOpen} aria-label="Main">
      <DesktopLinks>
        {indicator && (
          <Indicator
            aria-hidden="true"
            style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
          />
        )}
        {sections.map((s) => (
          <NavLink
            key={s.id}
            href={`#${s.id}`}
            ref={(el) => (linkRefs.current[s.id] = el)}
            $active={s.id === active}
            aria-current={s.id === active ? "location" : undefined}
          >
            {s.label}
          </NavLink>
        ))}
      </DesktopLinks>

      <MobileBar>
        <Brand href="#home" onClick={() => setMenuOpen(false)}>
          Martin Petrov
        </Brand>
        <CurrentSection aria-hidden="true">
          {active !== "home" && activeLabel}
        </CurrentSection>
        <MenuButton
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </MenuButton>
      </MobileBar>

      <MobileMenu id="mobile-menu" $open={menuOpen} hidden={!menuOpen}>
        {sections.map((s) => (
          <MobileLink
            key={s.id}
            href={`#${s.id}`}
            $active={s.id === active}
            aria-current={s.id === active ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {s.label}
          </MobileLink>
        ))}
      </MobileMenu>
    </Nav>
  );
};
export default NavBar;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const Nav = styled.nav`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 10;
  padding: ${(p) => (p.$scrolled ? "10px" : "40px")} 24px 10px;
  background: ${(p) => p.theme.bgColor}${(p) => (p.$scrolled && !p.$menuOpen ? "EE" : "")};
  box-shadow: ${(p) => (p.$scrolled ? "0 1px 0 " + p.theme.borderColor + ", 0 8px 24px rgba(17,17,17,0.06)" : "none")};
  backdrop-filter: ${(p) => (p.$scrolled ? "saturate(1.4) blur(10px)" : "none")};
  -webkit-backdrop-filter: ${(p) => (p.$scrolled ? "saturate(1.4) blur(10px)" : "none")};
  transition: padding 0.3s ease-in-out, box-shadow 0.2s ease-out, background-color 0.2s ease-out;

  ${mq.mobile} {
    padding: 0 8px 0 16px;
  }
`;

const DesktopLinks = styled.div`
  position: relative;
  display: inline-flex;
  gap: 8px;

  ${mq.mobile} {
    display: none;
  }
`;

const Indicator = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: 8px;
  background: ${(p) => p.theme.accentColor};
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), width 0.35s cubic-bezier(0.4, 0, 0.2, 1);
`;

const NavLink = styled.a`
  position: relative; /* sit above the indicator */
  padding: 10px 14px;
  border-radius: 8px;
  font-family: ${(p) => p.theme.bodyFont};
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  color: ${(p) => (p.$active ? "white" : p.theme.color)};
  transition: color 0.25s ease 0.05s;

  &:hover {
    color: ${(p) => (p.$active ? "white" : p.theme.accentColor)};
  }
`;

const MobileBar = styled.div`
  display: none;
  height: 56px;
  align-items: center;
  gap: 12px;

  ${mq.mobile} {
    display: flex;
  }
`;

const Brand = styled.a`
  font-family: ${(p) => p.theme.headingFont};
  font-weight: 700;
  font-size: 1.125rem;
  text-decoration: none;
`;

const CurrentSection = styled.span`
  flex: 1;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${(p) => p.theme.accentColor};
`;

const MenuButton = styled.button`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 8px;
  background: none;
  color: ${(p) => p.theme.color};
  font-size: 1.5rem;
  cursor: pointer;
`;

const MobileMenu = styled.div`
  display: none;

  ${mq.mobile} {
    display: ${(p) => (p.$open ? "flex" : "none")};
    flex-flow: column nowrap;
    gap: 4px;
    padding: 8px 8px 16px 0;
  }
`;

const MobileLink = styled.a`
  padding: 14px 12px;
  border-radius: 8px;
  font-size: 1.0625rem;
  font-weight: 600;
  text-decoration: none;
  background: ${(p) => (p.$active ? p.theme.accentColor : "transparent")};
  color: ${(p) => (p.$active ? "white" : p.theme.color)};
`;
