import GithubIcon from "../GithubIcon";
import LinkedInIcon from "../LinkedInIcon";

const Footer = () => (
    <footer className="footer">
        <div className="container footer-inner">
            <div>© {new Date().getFullYear()} Rohit Kumar. All rights reserved.</div>
            <div className="social-row" style={{ marginTop: 0 }}>
                <a href="https://github.com/rht-kr" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon size={17} /></a>
                <a href="https://www.linkedin.com/in/rht-kr16/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon size={17} /></a>
            </div>
        </div>
    </footer>
);

export default Footer;