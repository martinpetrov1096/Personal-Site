import styled from "styled-components";

/** Shared breakpoints. Use as `${mq.mobile} { ... }` inside styled blocks. */
export const breakpoints = { mobile: 640, tablet: 1000 };
export const mq = {
  mobile: `@media (max-width: ${breakpoints.mobile}px)`,
  tablet: `@media (max-width: ${breakpoints.tablet}px)`,
  desktop: `@media (min-width: ${breakpoints.tablet + 1}px)`,
};

export const Section = styled.section`
  width: 100%;
  max-width: 1200px;
  padding: ${(p) => p.theme.sectionSpacing} 24px 0;
  color: ${(p) => p.theme.color};
  font-family: ${(p) => p.theme.bodyFont};

  display: flex;
  flex-flow: column nowrap;
  align-items: center;

  ${mq.mobile} {
    padding-left: 16px;
    padding-right: 16px;
  }
`;

export const Title = styled.h2`
  font-family: ${(p) => p.theme.headingFont};
  font-weight: 400;
  font-size: ${(p) => p.theme.fontSize.h1};
  line-height: 1.05;
  letter-spacing: -0.01em;
  text-align: center;
  text-wrap: balance;
`;

export const Subtitle = styled.p`
  margin: 1rem 0 0;
  font-family: ${(p) => p.theme.headingFont};
  font-size: ${(p) => p.theme.fontSize.lead};
  line-height: 1.4;
  color: ${(p) => p.theme.mutedColor};
  text-align: center;
  text-wrap: balance;
`;

export const Paragraph = styled.p`
  max-width: 68ch;
  font-size: ${(p) => p.theme.fontSize.body};
  line-height: 1.7;
  color: ${(p) => p.theme.color};

  & + & {
    margin-top: 1em;
  }
`;

/** Primary call-to-action, usable as a link (`as="a"`) or a button. */
export const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 48px;
  padding: 0 1.5rem;
  border: none;
  border-radius: 999px;
  background-color: ${(p) => p.theme.accentColor};
  color: white;
  font-family: ${(p) => p.theme.bodyFont};
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;

  &:hover {
    background-color: ${(p) => p.theme.accentHoverColor};
  }
  &:active {
    transform: translateY(1px);
  }
  &:disabled {
    opacity: 0.6;
    cursor: progress;
  }
  & > svg {
    font-size: 1.1em;
  }
`;
