import styled from "styled-components";
import { HiArrowDown } from "react-icons/hi";
import { mq } from "../styles/global";

const Home = ({ id }) => (
  <Section id={id}>
    <Name>
      <span className="visually-hidden">Martin Petrov</span>
      <span aria-hidden="true">
        Mart<Dot>i</Dot>n Petrov
      </span>
    </Name>
    <Tagline>Full-stack software engineer · San Francisco</Tagline>
    <ScrollCue href="#resume" aria-label="Scroll to resume">
      <HiArrowDown />
    </ScrollCue>
  </Section>
);
export default Home;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const Section = styled.section`
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100svh;
  padding: 0 16px;
  display: flex;
  flex-flow: column nowrap;
  justify-content: center;
  align-items: center;
  /* Nudge the name slightly above true center, like the original layout */
  padding-bottom: 12vh;
`;

const Name = styled.h1`
  font-family: ${(p) => p.theme.headingFont};
  font-size: ${(p) => p.theme.fontSize.display};
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
  text-align: center;
`;

/* An "i" whose stem is black and whose dot is the accent color */
const Dot = styled.span`
  color: ${(p) => p.theme.accentColor};

  /* A dotless "ı" laid over the accent-colored "i" at its static position */
  &::before {
    content: "ı";
    position: absolute;
    color: ${(p) => p.theme.color};
  }
`;

const Tagline = styled.p`
  margin-top: 1.25rem;
  font-size: ${(p) => p.theme.fontSize.lead};
  color: ${(p) => p.theme.mutedColor};
  text-align: center;
`;

const ScrollCue = styled.a`
  position: absolute;
  bottom: 32px;
  left: 50%;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-left: -22px;
  border: 1px solid ${(p) => p.theme.borderColor};
  border-radius: 50%;
  color: ${(p) => p.theme.mutedColor};
  font-size: 1.25rem;
  animation: nudge 2.4s ease-in-out infinite;

  @keyframes nudge {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(6px); }
  }

  /* On desktop the tilted resume peeking in already invites scrolling */
  ${mq.desktop} {
    display: none;
  }
`;
