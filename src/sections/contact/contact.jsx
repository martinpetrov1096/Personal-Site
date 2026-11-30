import styled from "styled-components";
import { Section, Title, Subtitle } from "../../styles/global";
import ContactInfo from "./contact-info";
import ContactForm from "./contact-form";

const Contact = ({ id }) => (
  <Section id={id}>
    <Title>Contact</Title>
    <Subtitle>Shoot me an email, give me a call, or fill out the form below.</Subtitle>
    <Content>
      <ContactInfo />
      <ContactForm />
    </Content>
  </Section>
);
export default Contact;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const Content = styled.div`
  width: 100%;
  max-width: 820px;
  margin-top: clamp(2rem, 5vw, 3rem);
  display: flex;
  flex-flow: column nowrap;
  gap: 1.5rem;
`;
