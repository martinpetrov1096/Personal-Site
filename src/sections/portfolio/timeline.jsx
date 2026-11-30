import styled from "styled-components";
import { Paragraph, mq } from "../../styles/global";

const Timeline = ({ title, timelineItems }) => (
  <List>
    {timelineItems.map((t) => (
      <Item key={t.key}>
        <Text>
          <ItemTitle>{t.title}</ItemTitle>
          {t.description.map((p, i) => (
            <Paragraph key={i}>{p}</Paragraph>
          ))}
        </Text>
        <Figure>
          <Image src={t.image} alt={`${title}: ${t.title}`} loading="lazy" />
        </Figure>
      </Item>
    ))}
  </List>
);
export default Timeline;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const RAIL = "clamp(1.25rem, 4vw, 3rem)";

/* Vertical rail running down the left, with a dot per milestone */
const List = styled.ol`
  position: relative;
  list-style: none;
  margin-top: clamp(2.5rem, 6vw, 4.5rem);
  padding-left: ${RAIL};

  &::before {
    content: "";
    position: absolute;
    top: 0.6rem;
    bottom: 0;
    left: 4px;
    width: 2px;
    border-radius: 2px;
    background: linear-gradient(
      to bottom,
      ${(p) => p.theme.accentColor},
      ${(p) => p.theme.borderColor} 85%,
      transparent
    );
  }
`;

const Item = styled.li`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(1.5rem, 5vw, 4.5rem);

  & + & {
    margin-top: clamp(3rem, 8vw, 6rem);
  }

  &::before {
    content: "";
    position: absolute;
    top: 0.55rem;
    left: calc(-1 * ${RAIL});
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${(p) => p.theme.bgColor};
    border: 2px solid ${(p) => p.theme.accentColor};
  }

  ${mq.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
  }

  ${mq.desktop} {
    &::before {
      top: 50%;
    }
  }
`;

const Text = styled.div`
  min-width: 0;
`;

const ItemTitle = styled.h4`
  font-family: ${(p) => p.theme.headingFont};
  font-size: ${(p) => p.theme.fontSize.h3};
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 0.75rem;
`;

const Figure = styled.figure`
  margin: 0;

  ${mq.tablet} {
    order: -1;
    max-width: 560px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: auto;
  border-radius: 10px;
  box-shadow: ${(p) => p.theme.boxShadowSoft};
`;
