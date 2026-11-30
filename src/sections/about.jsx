import styled from "styled-components";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Section, Title, Paragraph, mq } from "../styles/global";
import about from "../config/about.json";

const About = ({ id }) => (
  <Section id={id}>
    <Layout>
      <ProfileCol>
        <ProfilePicture
          src={about.profileUrl}
          alt="Martin Petrov at Yosemite"
          width="800"
          height="800"
          loading="lazy"
        />
        <Links>
          <SocialLink href={about.linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </SocialLink>
          <SocialLink href={about.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </SocialLink>
        </Links>
      </ProfileCol>
      <TextCol>
        <Greeting>Hi, I'm Martin</Greeting>
        <Lead>
          I graduated from UC Davis in Fall 2020. Since then I've been working as a{" "}
          <em>Fullstack Software Engineer</em>. Despite working full time, I still love working on
          projects and learning new skills in my spare time. If I’m not coding you can find me
          weightlifting, working on my cars, or watching movies.
        </Lead>
        <Lead>
          Keep scrolling to learn a little bit about my most recent projects and my contact
          information.
        </Lead>
      </TextCol>
    </Layout>
  </Section>
);
export default About;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const Layout = styled.div`
  width: 100%;
  max-width: 1080px;
  display: grid;
  grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);

  ${mq.tablet} {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 1.5rem;
  }
`;

const ProfileCol = styled.div`
  display: flex;
  flex-flow: column nowrap;
  align-items: center;
  gap: 1rem;
  width: 100%;

  ${mq.tablet} {
    max-width: 240px;
  }
  ${mq.mobile} {
    max-width: 200px;
  }
`;

const ProfilePicture = styled.img`
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 50%;
  box-shadow: ${(p) => p.theme.boxShadowSoft};
`;

const Links = styled.div`
  display: flex;
  gap: 8px;
`;

const SocialLink = styled.a`
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  font-size: 2rem;
  transition: color 0.2s ease;

  &:hover {
    color: ${(p) => p.theme.accentColor};
  }
`;

const TextCol = styled.div`
  ${mq.tablet} {
    display: flex;
    flex-flow: column nowrap;
    align-items: center;
  }
`;

const Greeting = styled(Title)`
  text-align: left;
  margin-bottom: 1.5rem;

  ${mq.tablet} {
    text-align: center;
  }
`;

const Lead = styled(Paragraph)`
  font-family: ${(p) => p.theme.headingFont};
  font-size: ${(p) => p.theme.fontSize.lead};
  line-height: 1.65;

  & > em {
    font-style: normal;
    font-weight: 700;
    color: ${(p) => p.theme.accentColor};
  }
`;
