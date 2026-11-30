import styled from "styled-components";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import about from "../config/about.json";

const Footer = () => (
  <Wrapper>
    <span>© {new Date().getFullYear()} Martin Petrov</span>
    <Links>
      <a href={about.linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <FaLinkedin />
      </a>
      <a href={about.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <FaGithub />
      </a>
    </Links>
  </Wrapper>
);
export default Footer;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const Wrapper = styled.footer`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  max-width: 1200px;
  margin: clamp(3rem, 7vw, 6rem) auto 0;
  padding: 24px;
  border-top: 1px solid ${(p) => p.theme.borderColor};
  font-size: ${(p) => p.theme.fontSize.small};
  color: ${(p) => p.theme.mutedColor};
`;

const Links = styled.div`
  display: flex;
  gap: 8px;

  & > a {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    font-size: 1.25rem;
    transition: color 0.2s ease;
  }
  & > a:hover {
    color: ${(p) => p.theme.accentColor};
  }
`;
