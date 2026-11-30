import styled from "styled-components";
import { MdOpenInNew } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import ToolIcons from "./toolIcons";

const SmallProject = ({ title, description, image, tools, projectUrl, githubUrl }) => (
  <Card>
    <Thumb>
      <img src={image} alt={`Screenshot of ${title}`} loading="lazy" />
    </Thumb>
    <Body>
      <TitleRow>
        <Title>{title}</Title>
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
      </TitleRow>
      <Description>{description}</Description>
      <ToolIcons tools={tools} size="1.25rem" align="flex-start" />
    </Body>
  </Card>
);
export default SmallProject;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const Card = styled.article`
  display: flex;
  flex-flow: column nowrap;
  overflow: hidden;
  border: 1px solid ${(p) => p.theme.borderColor};
  border-radius: ${(p) => p.theme.radius};
  background: ${(p) => p.theme.surfaceColor};
  transition: box-shadow 0.25s ease, transform 0.25s ease;

  &:hover {
    box-shadow: ${(p) => p.theme.boxShadowSoft};
    transform: translateY(-2px);
  }
`;

const Thumb = styled.div`
  flex: none;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: ${(p) => p.theme.bgColor};
  border-bottom: 1px solid ${(p) => p.theme.borderColor};

  & > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
`;

const Body = styled.div`
  flex: 1;
  display: flex;
  flex-flow: column nowrap;
  gap: 0.75rem;
  padding: 1.25rem 1.25rem 1.5rem;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const Title = styled.h4`
  flex: 1;
  font-family: ${(p) => p.theme.headingFont};
  font-size: 1.375rem;
  font-weight: 700;
  line-height: 1.25;
`;

const IconLink = styled.a`
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  font-size: 1.25rem;
  color: ${(p) => p.theme.mutedColor};

  &:hover {
    color: ${(p) => p.theme.accentColor};
  }
`;

const Description = styled.p`
  flex: 1;
  font-size: 0.9375rem;
  line-height: 1.65;
`;
