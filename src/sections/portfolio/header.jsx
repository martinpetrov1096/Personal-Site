import styled from "styled-components";
import { FaGithub } from "react-icons/fa";
import { MdOpenInNew } from "react-icons/md";
import { Paragraph } from "../../styles/global";
import ToolIcons from "./toolIcons";

const PortfolioHeader = ({ id, title, description, tools = [], projectUrl, githubUrl }) => (
  <Wrapper>
    <Title id={id}>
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
    <ToolIcons tools={tools} size="1.75rem" />
    <Description>{description}</Description>
  </Wrapper>
);
export default PortfolioHeader;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const Wrapper = styled.header`
  display: flex;
  flex-flow: column nowrap;
  align-items: center;
  gap: 1.25rem;
  text-align: center;
`;

const Title = styled.h3`
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.15em 0.3em;
  font-family: ${(p) => p.theme.headingFont};
  font-size: ${(p) => p.theme.fontSize.h2};
  font-weight: 700;
  line-height: 1.1;
`;

const IconLink = styled.a`
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  font-size: clamp(1.25rem, 2.5vw, 1.75rem);
  color: ${(p) => p.theme.mutedColor};
  transition: color 0.2s ease;

  &:hover {
    color: ${(p) => p.theme.accentColor};
  }
`;

const Description = styled(Paragraph)`
  font-size: clamp(1rem, 1.4vw, 1.1875rem);
  text-align: left;
`;
