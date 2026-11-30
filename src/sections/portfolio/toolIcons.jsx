import styled from "styled-components";
import {
  SiDocker,
  SiDotnet,
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";

// Keys match the `tools` values in config/portfolio.json
const ICONS = {
  typescript: { Icon: SiTypescript, label: "TypeScript" },
  javascript: { Icon: SiJavascript, label: "JavaScript" },
  react: { Icon: SiReact, label: "React" },
  vuejs: { Icon: SiVuedotjs, label: "Vue.js" },
  nodejs: { Icon: SiNodedotjs, label: "Node.js" },
  docker: { Icon: SiDocker, label: "Docker" },
  "dot-net": { Icon: SiDotnet, label: ".NET" },
};

/** Row of logos for a project's tech stack. Unknown tools fall back to text. */
const ToolIcons = ({ tools = [], size = "1.5rem", align = "center" }) => {
  if (!tools.length) return null;
  return (
    <List aria-label="Built with" $size={size} $align={align}>
      {tools.map((t) => {
        const entry = ICONS[t];
        if (!entry) return <TextTool key={t}>{t}</TextTool>;
        const { Icon, label } = entry;
        return (
          <li key={t} title={label}>
            <Icon aria-hidden="true" />
            <span className="visually-hidden">{label}</span>
          </li>
        );
      })}
    </List>
  );
};
export default ToolIcons;

const List = styled.ul`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: ${(p) => p.$align};
  gap: 0.9rem;
  list-style: none;
  color: ${(p) => p.theme.mutedColor};

  & svg {
    display: block;
    font-size: ${(p) => p.$size};
  }
`;

const TextTool = styled.li`
  font-size: 0.8125rem;
  font-weight: 600;
`;
