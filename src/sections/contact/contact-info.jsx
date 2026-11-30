import styled from "styled-components";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";
import contact from "../../config/contact.json";
import { mq } from "../../styles/global";

const telHref = (phone) => "tel:" + phone.replace(/[^\d+]/g, "");

const ContactInfo = () => (
  <List>
    <li>
      <Item href={`mailto:${contact.email}`}>
        <HiMail aria-hidden="true" />
        <span>{contact.email}</span>
      </Item>
    </li>
    <li>
      <Item href={telHref(contact.phone)}>
        <HiPhone aria-hidden="true" />
        <span>{contact.phone}</span>
      </Item>
    </li>
    <li>
      <Item as="span">
        <HiLocationMarker aria-hidden="true" />
        <span>{contact.location}</span>
      </Item>
    </li>
  </List>
);
export default ContactInfo;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const List = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;

  ${mq.mobile} {
    flex-flow: column nowrap;
    align-items: stretch;
  }
`;

const Item = styled.a`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 48px;
  padding: 0 1.1rem;
  border: 1px solid ${(p) => p.theme.borderColor};
  border-radius: 999px;
  background: ${(p) => p.theme.surfaceColor};
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition: border-color 0.2s ease, color 0.2s ease;

  & > svg {
    flex: none;
    font-size: 1.15rem;
    color: ${(p) => p.theme.accentColor};
  }

  &[href]:hover {
    border-color: ${(p) => p.theme.accentColor};
    color: ${(p) => p.theme.accentColor};
  }

  ${mq.mobile} {
    border-radius: ${(p) => p.theme.radius};
  }
`;
