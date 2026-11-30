import { useId, useRef, useState } from "react";
import styled from "styled-components";
import { FaGithub } from "react-icons/fa";
import { MdOpenInNew } from "react-icons/md";
import { HiArrowDown } from "react-icons/hi";
import { Paragraph, mq } from "../../styles/global";
import ToolIcons from "./toolIcons";
import Timeline from "./timeline";

/**
 * A featured project, editorial style: a short italic summary (the
 * "standfirst") next to the hero image, with "Continue reading" opening the
 * full overview and the build timeline underneath.
 *
 * Uses `summary` from portfolio.json; without one, the description is shown
 * as the standfirst and there's nothing to expand except the timeline.
 */
const FeaturedProject = ({ project, index }) => {
  const { title, summary, description, tools = [], projectUrl, githubUrl, timelineItems = [] } = project;
  const hero = project.image || timelineItems[0]?.image;
  const [open, setOpen] = useState(false);
  const articleRef = useRef(null);
  const headingId = useId();
  const bodyId = useId();

  const close = () => {
    setOpen(false);
    // Closing from the bottom of a long story: bring the project back into view.
    const top = articleRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) articleRef.current.scrollIntoView({ block: "start" });
  };
  const toggle = () => (open ? close() : setOpen(true));

  return (
    <Article ref={articleRef} aria-labelledby={headingId}>
      <Intro>
        <IntroText>
          <Eyebrow>Project {String(index + 1).padStart(2, "0")}</Eyebrow>
          <Title id={headingId}>
            {title}
            {projectUrl && (
              <IconLink href={projectUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title}`}>
                <MdOpenInNew />
              </IconLink>
            )}
            {githubUrl && (
              <IconLink href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${title} on GitHub`}>
                <FaGithub />
              </IconLink>
            )}
          </Title>
          <ToolIcons tools={tools} size="1.5rem" align="flex-start" />
          <Standfirst>{summary || description}</Standfirst>
          <ReadToggle type="button" aria-expanded={open} aria-controls={bodyId} onClick={toggle} $open={open}>
            {open ? "Back to the summary" : "Continue reading"}
            <HiArrowDown aria-hidden="true" />
          </ReadToggle>
        </IntroText>
        {hero && <Hero src={hero} alt={`Screenshot of ${title}`} loading="lazy" />}
      </Intro>

      <Collapse id={bodyId} $open={open} aria-hidden={!open} {...(open ? {} : { inert: "" })}>
        <div>
          <Story>
            {summary && <Overview>{description}</Overview>}
            <Timeline title={title} timelineItems={timelineItems} />
            <BackRow>
              <ReadToggle type="button" aria-controls={bodyId} onClick={close} $open>
                Back to the summary
                <HiArrowDown aria-hidden="true" />
              </ReadToggle>
            </BackRow>
          </Story>
        </div>
      </Collapse>
    </Article>
  );
};
export default FeaturedProject;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const Article = styled.article`
  width: 100%;
  padding: clamp(2.5rem, 6vw, 4rem) 0;
  border-top: 1px solid ${(p) => p.theme.borderColor};

  &:first-of-type {
    margin-top: clamp(2rem, 5vw, 3.5rem);
  }
`;

const Intro = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 3.5rem);

  ${mq.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
  }
`;

const IntroText = styled.div`
  display: flex;
  flex-flow: column nowrap;
  align-items: flex-start;
  gap: 0.75rem;
`;

const Eyebrow = styled.p`
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${(p) => p.theme.accentColor};
`;

const Title = styled.h3`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0 0.2em;
  font-family: ${(p) => p.theme.headingFont};
  font-size: clamp(2rem, 4.5vw, 3.25rem);
  font-weight: 700;
  line-height: 1.1;
`;

const IconLink = styled.a`
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  font-size: clamp(1.25rem, 2.2vw, 1.5rem);
  color: ${(p) => p.theme.mutedColor};
  transition: color 0.2s ease;

  &:hover {
    color: ${(p) => p.theme.accentColor};
  }
`;

const Standfirst = styled.p`
  margin-top: 0.5rem;
  font-family: ${(p) => p.theme.headingFont};
  font-style: italic;
  font-size: clamp(1.1875rem, 1.9vw, 1.4375rem);
  line-height: 1.5;
  color: #2e2e2a;
`;

const ReadToggle = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  padding: 0;
  border: none;
  background: none;
  font-family: ${(p) => p.theme.bodyFont};
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${(p) => p.theme.accentColor};
  cursor: pointer;

  &:hover {
    color: ${(p) => p.theme.accentHoverColor};
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  & > svg {
    transition: transform 0.35s ease;
    transform: rotate(${(p) => (p.$open ? "180deg" : "0deg")});
  }
`;

const Hero = styled.img`
  width: 100%;
  height: auto;
  border-radius: 10px;
  box-shadow: ${(p) => p.theme.boxShadowSoft};

  ${mq.tablet} {
    order: -1;
    max-width: 560px;
  }
`;

/*
 * Smooth open/close without measuring: animate the grid row from 0fr to 1fr.
 * The inner wrapper is widened a little so image shadows aren't clipped.
 */
const Collapse = styled.div`
  display: grid;
  grid-template-rows: ${(p) => (p.$open ? "1fr" : "0fr")};
  opacity: ${(p) => (p.$open ? 1 : 0)};
  transition: grid-template-rows 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.45s ease;

  & > div {
    min-height: 0;
    overflow: hidden;
    margin: 0 -24px;
    padding: 0 24px;
  }
`;

const Story = styled.div`
  padding: clamp(2rem, 5vw, 3rem) 0 0.5rem;
`;

const Overview = styled(Paragraph)`
  max-width: 760px;
  margin: 0 auto;
  font-size: clamp(1.0625rem, 1.4vw, 1.1875rem);
  line-height: 1.8;

  /* Drop cap */
  &::first-letter {
    float: left;
    font-family: ${(p) => p.theme.headingFont};
    font-weight: 700;
    font-size: 3.5em;
    line-height: 0.8;
    padding: 0.1em 0.1em 0 0;
    color: ${(p) => p.theme.accentColor};
  }
`;

const BackRow = styled.div`
  display: flex;
  justify-content: center;
  margin-top: clamp(2rem, 5vw, 3rem);
`;
