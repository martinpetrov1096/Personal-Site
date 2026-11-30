import { useState } from "react";
import emailjs from "@emailjs/browser";
import styled, { css } from "styled-components";
import { IoMdSend } from "react-icons/io";
import emailConfig from "../../config/email.json";
import contact from "../../config/contact.json";
import { mq } from "../../styles/global";
import { useInViewOnce } from "../../hooks";

/**
 * Contact form styled as a handwritten index card: a red header rule and
 * margin line, blue ruled lines for the message, and handwriting for
 * everything the visitor types.
 */
const ContactForm = () => {
  // idle | sending | sent | error
  const [status, setStatus] = useState("idle");
  // Slide the card up like a sheet of paper the first time it's seen
  const [slotRef, inView] = useInViewOnce({ threshold: 0.15 });

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(
        emailConfig.serviceId,
        emailConfig.templateId,
        e.currentTarget,
        emailConfig.userId,
      );
      setStatus("sent");
    } catch (err) {
      console.error("Failed to send message", err);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <Slot ref={slotRef} $in={inView}>
        <Card as="div" role="status">
          <Header>
            <StaticRow>
              <Label as="span">To</Label>
              <Handwritten>Martin Petrov</Handwritten>
            </StaticRow>
          </Header>
          <Note>
            Thanks! Your note is on its way.
            <br />
            I'll make sure to respond to you soon.
            <Signature>— Martin</Signature>
          </Note>
        </Card>
      </Slot>
    );
  }

  return (
    <Slot ref={slotRef} $in={inView}>
      <Card onSubmit={sendEmail}>
        <Header>
          <StaticRow>
            <Label as="span">To</Label>
            <Handwritten>Martin Petrov</Handwritten>
          </StaticRow>
          <FieldRow>
            <Label htmlFor="contact-name">From</Label>
            <Input
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              required
            />
          </FieldRow>
          <FieldRow>
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              required
            />
          </FieldRow>
          <FieldRow>
            <Label htmlFor="contact-subject">Subject</Label>
            <Input id="contact-subject" name="subject" placeholder="What's this about?" required />
          </FieldRow>
        </Header>

        <label htmlFor="contact-message" className="visually-hidden">
          Message
        </label>
        <Message
          id="contact-message"
          name="message"
          rows={6}
          placeholder="Write your note here…"
          required
        />

        {status === "error" && (
          <Error role="alert">
            Something went wrong sending your message. Please try again, or email me directly at{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </Error>
        )}

        <Footer>
          <Send type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send"}
            <IoMdSend aria-hidden="true" />
          </Send>
        </Footer>
      </Card>
    </Slot>
  );
};
export default ContactForm;

///////////////////////////////////////////////////////////////////
///////////////////////////// CSS /////////////////////////////////
///////////////////////////////////////////////////////////////////

const RULE_BLUE = "#C5D7E8";
const MARGIN_RED = "#E6A1A1";
const LINE = "2.25rem"; // height of one ruled line
const MARGIN = "clamp(2.25rem, 7vw, 4rem)"; // where the red margin line sits

const handwriting = css`
  font-family: "Indie Flower", "Comic Sans MS", cursive;
  /* Never below 16px, so iOS Safari doesn't zoom on focus */
  font-size: clamp(1.25rem, 2.2vw, 1.5rem);
  color: #1d2f3f;
`;

/*
 * The untransformed wrapper is what gets observed, so the trigger point
 * doesn't move while the card itself is offset.
 */
const Slot = styled.div`
  & > * {
    transform: ${(p) =>
      p.$in
        ? "translate3d(0, 0, 0) rotate(0deg)"
        : "translate3d(0, min(45vh, 420px), 0) rotate(3.5deg)"};
    opacity: ${(p) => (p.$in ? 1 : 0)};
    transform-origin: 30% 100%;
    transition:
      transform 1.1s cubic-bezier(0.16, 0.84, 0.3, 1),
      opacity 0.45s ease-out;
    will-change: transform;
  }
`;

const Card = styled.form`
  position: relative;
  display: flex;
  flex-flow: column nowrap;
  padding: 1.25rem clamp(1rem, 4vw, 2.5rem) 1.5rem calc(${MARGIN} + clamp(0.75rem, 2vw, 1.25rem));
  border-radius: 6px;
  background: #fffefa;
  box-shadow: ${(p) => p.theme.boxShadowSoft};

  /* Red margin line down the left side of the card */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: ${MARGIN};
    width: 1.5px;
    background: ${MARGIN_RED};
  }
`;

/* Header block above the red rule, like the top of an index card */
const Header = styled.div`
  display: flex;
  flex-flow: column nowrap;
  padding-bottom: 0.75rem;
  margin-bottom: 0.5rem;
  border-bottom: 2px solid ${MARGIN_RED};
`;

const rowStyles = css`
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  min-height: ${LINE};
`;

const StaticRow = styled.div`
  ${rowStyles}
`;

const FieldRow = styled.div`
  ${rowStyles}
`;

const Label = styled.label`
  flex: 0 0 4.25rem;
  font-family: ${(p) => p.theme.bodyFont};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${(p) => p.theme.mutedColor};

  ${mq.mobile} {
    flex-basis: 3.75rem;
  }
`;

const Handwritten = styled.span`
  ${handwriting}
  line-height: ${LINE};
`;

const Input = styled.input`
  ${handwriting}
  flex: 1;
  min-width: 0;
  height: ${LINE};
  padding: 0 0.25rem;
  border: none;
  border-bottom: 1px solid ${RULE_BLUE};
  border-radius: 0;
  background: transparent;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &::placeholder {
    color: #a3adb6;
  }
  &:focus {
    outline: none;
    border-bottom-color: ${(p) => p.theme.accentColor};
    box-shadow: inset 0 -1px 0 ${(p) => p.theme.accentColor};
  }
`;

/* Ruled lines that scroll with the text */
const Message = styled.textarea`
  ${handwriting}
  display: block;
  width: 100%;
  min-height: calc(${LINE} * 6);
  padding: 0 0.25rem;
  border: none;
  border-radius: 0;
  line-height: ${LINE};
  resize: vertical;
  background-color: transparent;
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent calc(${LINE} - 1px),
    ${RULE_BLUE} calc(${LINE} - 1px),
    ${RULE_BLUE} ${LINE}
  );
  background-attachment: local;

  &::placeholder {
    color: #a3adb6;
  }
  &:focus {
    outline: none;
  }
`;

const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 1rem;
`;

const Send = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 48px;
  padding: 0 1.4rem;
  border: 1.5px solid ${(p) => p.theme.accentColor};
  border-radius: 999px;
  background: transparent;
  color: ${(p) => p.theme.accentColor};
  font-family: "Indie Flower", "Comic Sans MS", cursive;
  font-size: 1.375rem;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  &:hover:not(:disabled) {
    background: ${(p) => p.theme.accentColor};
    color: white;
  }
  &:disabled {
    opacity: 0.6;
    cursor: progress;
  }
  & > svg {
    font-size: 1.1rem;
  }
`;

const Error = styled.p`
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  background: ${(p) => p.theme.errorColor}12;
  color: ${(p) => p.theme.errorColor};
  font-size: 0.9375rem;
  line-height: 1.5;
`;

const Note = styled.p`
  ${handwriting}
  line-height: ${LINE};
  padding: 0 0.25rem;
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent calc(${LINE} - 1px),
    ${RULE_BLUE} calc(${LINE} - 1px),
    ${RULE_BLUE} ${LINE}
  );
`;

const Signature = styled.span`
  display: block;
  text-align: right;
  padding-right: 1rem;
`;
