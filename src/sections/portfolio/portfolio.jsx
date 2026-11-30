import styled from "styled-components";
import { Section, Title, mq } from "../../styles/global";
import PortfolioHeader from "./header";
import Timeline from "./timeline";
import SmallProject from "./smallProject";
import portfolio from "../../config/portfolio.json";

const featured = portfolio.filter((p) => p.timelineItems);
const others = portfolio.filter((p) => !p.timelineItems);

const Portfolio = ({ id }) => (
  <Section id={id}>
    <Title>Portfolio</Title>
    {featured.map((p) => (
      <Featured key={p.key} aria-labelledby={`project-${p.key}`}>
        <PortfolioHeader
          id={`project-${p.key}`}
          title={p.title}
          description={p.description}
          tools={p.tools}
          projectUrl={p.projectUrl}
          githubUrl={p.githubUrl}
        />
        <Timeline title={p.title} timelineItems={p.timelineItems} />
      </Featured>
    ))}

    {others.length > 0 && (
      <Others aria-labelledby="other-projects">
        <OthersTitle id="other-projects">Other projects</OthersTitle>
        <Grid>
          {others.map((p) => (
            <SmallProject key={p.key} {...p} />
          ))}
        </Grid>
      </Others>
    )}
  </Section>
);
export default Portfolio;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const Featured = styled.article`
  width: 100%;
  margin-top: clamp(3.5rem, 9vw, 7rem);
`;

const Others = styled.section`
  width: 100%;
  margin-top: clamp(4rem, 10vw, 8rem);
`;

const OthersTitle = styled.h3`
  font-family: ${(p) => p.theme.headingFont};
  font-size: ${(p) => p.theme.fontSize.h2};
  font-weight: 700;
  line-height: 1.1;
  text-align: center;
  margin-bottom: clamp(2rem, 5vw, 3.5rem);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: clamp(1.25rem, 3vw, 2rem);

  ${mq.mobile} {
    gap: 1.25rem;
  }
`;
