import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    name: "TripIntel",
    category: "Full-Stack Web App",
    tools: "React 19, TypeScript, Express 5, SQLite, Leaflet, Fuse.js",
    image: "/images/placeholder.webp",
    link: "https://shrivansh-tripintel.netlify.app",
  },
  {
    name: "Kisan Bazaar",
    category: "Flutter Mobile App",
    tools: "Flutter, Dart, Provider, SharedPreferences, Material 3",
    image: "/images/placeholder.webp",
    link: "https://shrivansh-kisan-bazaar.netlify.app",
  },
  {
    name: "SkyCast",
    category: "Weather Dashboard",
    tools: "React 18, TypeScript, Tailwind, TanStack Query, Radix UI",
    image: "/images/placeholder.webp",
    link: "https://shrivansh-skycast.netlify.app",
  },
  {
    name: "AeroLink",
    category: "URL Shortener & Analytics",
    tools: "Node.js, Express, REST API, Vanilla JS",
    image: "/images/placeholder.webp",
    link: "https://github.com/ShriVansh919/url-shortener",
  },
  {
    name: "EPUB to Audiobook",
    category: "AI / Python Pipeline",
    tools: "Python, DeepSeek R1, Qwen3-TTS",
    image: "/images/placeholder.webp",
    link: "https://github.com/ShriVansh919",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
