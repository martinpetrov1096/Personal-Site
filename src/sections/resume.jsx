import styled from "styled-components";
import { FaDownload } from "react-icons/fa";
import { HiArrowsExpand } from "react-icons/hi";
import { Section, Title, Subtitle, Button, mq } from "../styles/global";
import { useScrolledPast } from "../hooks";

const RESUME_PDF = "resume/resume.pdf";

const Resume = ({ id }) => {
  // On desktop the resume starts tilted, peeking into the home screen,
  // and straightens out once you scroll.
  const settled = useScrolledPast(0.2);

  return (
    <Section id={id}>
      <Layout>
        <Preview>
          <Img
            src="resume/resume.svg"
            alt="Preview of Martin Petrov's resume"
            width="816"
            height="1056"
            $settled={settled}
          />
          <PreviewFade />
          <ExpandLink href={RESUME_PDF} target="_blank" rel="noopener noreferrer">
            <HiArrowsExpand /> View full resume
          </ExpandLink>
        </Preview>
        <TextCol>
          <Title as="h2">Busy?</Title>
          <Subtitle>Here's the summarized version.</Subtitle>
          <DownloadButton as="a" href={RESUME_PDF} download="martin-petrov-resume.pdf">
            <FaDownload aria-hidden="true" /> Download PDF
          </DownloadButton>
        </TextCol>
      </Layout>
    </Section>
  );
};
export default Resume;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const Layout = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(2rem, 6vw, 6rem);

  ${mq.tablet} {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 2rem;
  }
`;

const TextCol = styled.div`
  display: flex;
  flex-flow: column nowrap;
  align-items: center;

  ${mq.tablet} {
    order: -1;
  }
`;

const DownloadButton = styled(Button)`
  margin-top: 2rem;
`;

const Preview = styled.div`
  position: relative;
  width: 100%;
  max-width: 640px;

  ${mq.tablet} {
    max-width: 520px;
    max-height: 62vh;
    overflow: hidden;
    border-radius: 8px;
    box-shadow: ${(p) => p.theme.boxShadowSoft};
  }
`;

const Img = styled.img`
  width: 100%;
  height: auto;
  position: relative;
  z-index: 1;
  background: white;

  ${mq.desktop} {
    box-shadow: ${(p) => (p.$settled ? p.theme.boxShadowSmall : p.theme.boxShadowBig)};
    transition: transform 0.6s ease-in-out, box-shadow 0.6s ease-in-out;
    transform: ${(p) =>
      p.$settled
        ? "translate3d(0, 0, 0) rotate(0) scale(1)"
        : "translate3d(-20vw, -48vh, 0) rotate(-22deg) scale(1.2)"};
  }

  @media (min-width: 1001px) and (prefers-reduced-motion: reduce) {
    transform: none;
  }
`;

/* Mobile/tablet only: fade the cropped preview into a "view full" link */
const PreviewFade = styled.div`
  display: none;

  ${mq.tablet} {
    display: block;
    position: absolute;
    inset: auto 0 0 0;
    height: 45%;
    z-index: 2;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0), #ffffff 85%);
    pointer-events: none;
  }
`;

const ExpandLink = styled.a`
  display: none;

  ${mq.tablet} {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    position: absolute;
    left: 50%;
    bottom: 20px;
    z-index: 3;
    transform: translateX(-50%);
    padding: 10px 16px;
    border: 1px solid ${(p) => p.theme.borderColor};
    border-radius: 999px;
    background: white;
    font-size: ${(p) => p.theme.fontSize.small};
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    color: ${(p) => p.theme.accentColor};
  }
`;
