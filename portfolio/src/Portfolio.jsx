import React, { useState } from "react";
import './Portfolio.css';
import { ButtonPrimary } from "./components/Button";
import { ButtonSecondary } from "./components/Button";
import ovrlooxImg from "./assets/ovrlooxImg.png";
import eagleImg from "./assets/eagleImg.png";

import perfectRevealImg from "./assets/PERFECTREVEALPLANNERS.png";
import coffeecrepeImg from "./assets/coffee&crepeImg.png";

import javaIcon from "./assets/icons/java-brands-solid.png";
import jsIcon from "./assets/icons/js-brands-solid.png";
import reactIcon from "./assets/icons/react-brands-solid.png";
import nodeIcon from "./assets/icons/node-brands-solid.png";
import htmlIcon from "./assets/icons/html5-brands-solid.png";
import cssIcon from "./assets/icons/css-brands-solid.png";
import gitIcon from "./assets/icons/github-brands-solid.png";




export default function Portfolio() {

    return (
        <div className="portfolio">
            <Nav></Nav>
            <Hero></Hero>
            <Projects></Projects>
            <About></About>
            <Contact></Contact>
        </div>
    );
}

function Nav() {
    const [open, setOpen] = useState(false);

    return (
        <div className="navBar">
            <h3>Mohammed Shoaib Imran</h3>

            <button
                className={`burger ${open ? "open" : ""}`}
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
                aria-expanded={open}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <div className={`btns-wraper ${open ? "open" : ""}`}>
                <div className={`btns-wraper ${open ? "open" : ""}`}>
                    <a href="#home" className="btn btn-secondary" onClick={() => setOpen(false)}>Home</a>
                    <a href="#about" className="btn btn-secondary" onClick={() => setOpen(false)}>About</a>
                    <a href="#contact" className="btn btn-primary" onClick={() => setOpen(false)}>Contact</a>
                </div>
            </div>
        </div>
    );
}



function Hero() {
    return (
        <div id="home" className="hero-card">
            <div>
                <p className="intro">Hey, I'm <span>Mohammed Shoaib Imran</span></p>
            </div>
            <div>
                <p className="tag-line">I build software for real problems<br></br> — <span>mine, </span>and other people's.</p>
            </div>
            <div className="hero-btns-wraper">
                 <a href="#projects" className="btn btn-secondary" onClick={() => setOpen(false)}>See my work</a>
                 <a href="#contact" className="btn btn-primary" onClick={() => setOpen(false)}>Get in touch</a>
            </div>

        </div>
    )
}



function Projects() {
    return (
        <div id="projects" className="projects-section">

            <div className="project-section-header">
                <h1>Projects</h1>
                <hr />
            </div>

            <div className="project-card project-card-left">
                <h2 className="mobile-header">Perfect Reveal Planners</h2>
                <div className="project-img-wraper">
                    <img src={perfectRevealImg} alt="Perfect Reveal Planners website screenshot" />
                </div>
                <div className="about-project">
                    <h2>Perfect Reveal Planners</h2>
                    <p className="used-tech">Web · Vercel · AI-Assisted Dev</p>
                    <p className="about">A booking website for a surprise-event planning business in Hyderabad — birthdays, anniversaries, proposals. Built solo end-to-end, from the dark-and-gold brand look to the booking flow. Live in production with a growing Instagram audience driving real bookings.</p>
                    <div className="project-btns-wraper">
                        <ButtonSecondary className="view-code-btn" onClick={() => window.open("https://github.com/shoaibimran9381/Perfect-Reveal-Planners")} >View code</ButtonSecondary>
                        <ButtonPrimary className="cta-btn" onClick={() => window.open("https://perfect-reveal-planners.vercel.app")} >View site</ButtonPrimary>
                    </div>
                </div>
            </div>

            <div className="project-card project-card-right">
                <h2 className="mobile-header">Eagle</h2>
                <div className="project-img-wraper">
                    <img src={eagleImg} alt="EAGLE smart glass hardware prototype" />
                </div>
                <div className="about-project">
                    <h2>Home Automation Appliances</h2>
                    <p className="used-tech">ESP32 · Firebase · IoT · Relay Control</p>
                    <p className="about">A 4-channel smart relay system built as a semester project — controls real appliances from a web dashboard, with the option to toggle individual relays or cut all power at once. The ESP32 syncs with Firebase Realtime Database, so every toggle updates both the physical hardware and the live console instantly. Built with a team, from wiring the relay circuit to writing the dashboard.</p>
                    <div className="project-btns-wraper">
                        <ButtonPrimary className="cta-btn" onClick={() => window.open("https://shoaibimran001.github.io/HOME-AUTOMATION-APPLIANCES/")}>View site</ButtonPrimary>
                    </div>
                </div>
            </div>

            <div className="project-card project-card-left">
                <h2 className="mobile-header">RGB Display Board</h2>
                <div className="project-img-wraper">
                    <img src={ovrlooxImg} alt="RGB Display Board app screenshot" />
                </div>
                <div className="about-project">
                    <h2>RGB Display Board</h2>
                    <p className="used-tech">ESP32 · WS2812B · NeoPixel · IoT</p>
                    <p className="about">A scrolling RGB LED display board controlled from a custom web app — set the message, pick any color from a live color wheel, adjust brightness and scroll speed, and choose the scroll direction. The ESP32 drives a strip of WS2812B addressable LEDs to render the text in real time. Built with a team for a college project.</p>
                    <div className="project-btns-wraper">
                        <ButtonPrimary className="cta-btn" onClick={() => window.open("https://shoaibimran001.github.io/RGB-Display-Board/")}>View site</ButtonPrimary>
                    </div>
                </div>
            </div>

        </div>
    );
}




function About() {
    const skills = [
        { name: "Java", icon: javaIcon },
        { name: "JavaScript", icon: jsIcon },
        { name: "React", icon: reactIcon },
        { name: "Node.js", icon: nodeIcon },
        { name: "Html", icon: htmlIcon },
        { name: "Css", icon: cssIcon },
        { name: "Github", icon: gitIcon }
    ];

    return (
        <div id="about" className="about-section">

            <div className="section-header">
                <hr />
                <h1>About</h1>
                <hr />
            </div>

            <p className="about-bio">
                I'm a 2nd-year B.Tech student at St Martins Engineering College interested in web development and IoT. I've built a website for a local business and worked on team hardware projects using ESP32, Firebase, and real-time systems — exploring AI-assisted development to build faster. I learn best by doing,
            </p>
            <p className="about-tags">
                Firebase · ESP32/IoT · AI-Assisted Development · GitHub
            </p>


        </div>
    );
}



const socials = [
    {
        name: "GitHub", url: "https://github.com/shoaibimran001", icon: gitIcon

    },
];

function Contact() {
    return (
        <div id="contact" className="contact-section">

            <div className="section-header">
                <h1>Contact</h1>
                <hr />
            </div>

            <p className="contact-line">
                Open for freelance work and always happy to talk about a project.
                Best way to reach me:
            </p>

            <a className="contact-email" href="mailto:shoaibimran001@gmail.com">
                shoaibimran001@gmail.com
            </a>

            <div className="socials-row">
                {socials.map((social) => (
                    <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="social-link"
                    >
                        <img src={social.icon} alt="" />
                    </a>
                ))}
            </div>

        </div>
    );
}

