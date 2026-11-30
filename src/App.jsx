import styled, { ThemeProvider } from "styled-components";
import NavBar from "./components/navbar";
import Footer from "./components/footer";
import Home from "./sections/home";
import Resume from "./sections/resume";
import Portfolio from "./sections/portfolio/portfolio";
import About from "./sections/about";
import Contact from "./sections/contact/contact";
import theme from "./config/theme.json";
import { useActiveSection } from "./hooks";

const sections = [
  { id: "home", label: "Home", Component: Home },
  { id: "resume", label: "Resume", Component: Resume },
  { id: "about", label: "About", Component: About },
  { id: "portfolio", label: "Portfolio", Component: Portfolio },
  { id: "contact", label: "Contact", Component: Contact },
];
const sectionIds = sections.map((s) => s.id);

export default function App() {
  const active = useActiveSection(sectionIds);

  return (
    <ThemeProvider theme={theme}>
      <NavBar sections={sections} active={active} />
      <Main>
        {sections.map(({ id, Component }) => (
          <Component key={id} id={id} />
        ))}
      </Main>
      <Footer />
    </ThemeProvider>
  );
}

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const Main = styled.main`
  background: ${(p) => p.theme.bgColor};
  display: flex;
  flex-flow: column nowrap;
  align-items: center;
`;
