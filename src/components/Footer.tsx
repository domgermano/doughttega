import styled from "styled-components";
import wordmark from "../assets/wordmark_clean.svg";
import BoundedBox from "./layout/BoundedBox";
import EmailIcon from "./icons/EmailIcon";
import InstagramIcon from "./icons/InstagramIcon";

const FooterOuter = styled.footer`
  background: ${(p) => p.theme.colors.mustard};
  padding-block: ${(p) => p.theme.space[6]};
`;

const FooterInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Wordmark = styled.img`
  display: block;
  height: ${(p) => p.theme.space[8]};
  width: auto;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: ${(p) => p.theme.space[3]};
`;

const IconLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 2px solid currentColor;
  border-radius: 50%;
  color: ${(p) => p.theme.colors.darkGreen};
  transition: transform 0.1s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.06);
    transform: translateY(-${(p) => p.theme.space[1]});
  }

  &:active {
    transform: translateY(${(p) => p.theme.space[1]});
  }

  /* The global mustard focus ring is invisible on the mustard bar */
  &:focus-visible {
    outline-color: ${(p) => p.theme.colors.darkGreen};
    border-radius: 50%;
  }
`;

function Footer() {
  return (
    <FooterOuter>
      <BoundedBox>
        <FooterInner>
          <Wordmark src={wordmark} alt="Doughttega" />
          <SocialLinks>
            <IconLink
              href="https://www.instagram.com/doughttega/"
              target="_blank"
              rel="noreferrer"
              aria-label="Doughttega on Instagram"
            >
              <InstagramIcon />
            </IconLink>
            <IconLink
              href="mailto:admin@doughttega.com.au"
              aria-label="Email Doughttega"
              title="admin@doughttega.com.au"
            >
              <EmailIcon />
            </IconLink>
          </SocialLinks>
        </FooterInner>
      </BoundedBox>
    </FooterOuter>
  );
}

export default Footer;
