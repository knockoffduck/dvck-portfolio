import { createFileRoute, Link } from "@tanstack/react-router";
import Particles from "@/blocks/Backgrounds/Particles/Particles";
import { Button } from "@/components/ui/button";
import Magnet from "@/blocks/Animations/Magnet/Magnet";
import { Github, Linkedin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Projects from "@/components/projects";
import AnimatedContent from "@/blocks/Animations/AnimatedContent/AnimatedContent";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <div className="bg-[#1E1E1E] w-full overflow-hidden relative flex flex-col items-center justify-between">
      <div className="absolute h-full w-full">
        <Particles
          particleColors={["#ffffff", "#ffffff"]}
          particleCount={200}
          particleSpread={15}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={false}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>
      <section className="w-full h-screen flex items-center justify-between">
        <div className=" relative z-20 flex flex-col gap-4 pl-72 h-full justify-center">
          <div>
            <h1 className="font-display text-7xl text-[#44CCFF] leading-16">
              DAFFA
            </h1>
            <h1 className="font-display text-7xl text-[#DEDEDE] ml-4">
              FATHUROHMAN
            </h1>
          </div>
          <div className="font-body w-3xl text-[#DEDEDE] mb-4">
            <span>
              I'm a <b>full-stack developer</b> specialising in modern web
              applications. I build responsive front ends with React and
              Next.js, and efficient back ends with Hono.js, all written in
              TypeScript. Explore my projects to see my work.
            </span>
          </div>
          <Magnet className="w-fit" magnetStrength={3} padding={60}>
            <Button
              variant="outline"
              className="cursor-pointer bg-[#44CCFF] w-32 h-12 font-display text-lg rounded-none"
            >
              HIRE ME
            </Button>
          </Magnet>
        </div>
        <div className="h-full w-full flex flex-col">
          <div className="h-full w-full"></div>
          <div className="relative z-20 flex flex-col gap-12 pr-12 h-full w-full justify-end mb-20">
            <AnimatedContent
              distance={50}
              direction="vertical"
              reverse={true}
              config={{ tension: 80, friction: 20 }}
              initialOpacity={0.2}
              animateOpacity
              scale={1}
              threshold={0.1}
            >
              <div className="flex flex-col items-end">
                <h5 className="font-display text-[#44CCFF] text-3xl">2+</h5>
                <h4 className="font-body text-[#DEDEDE]">Projects Completed</h4>
              </div>
            </AnimatedContent>
            <AnimatedContent
              distance={50}
              direction="vertical"
              reverse={true}
              config={{ tension: 60, friction: 20 }}
              initialOpacity={0.2}
              animateOpacity
              scale={1}
              threshold={0.1}
            >
              <div className="flex flex-col items-end">
                <h5 className="font-display text-[#44CCFF] text-3xl">2+</h5>
                <h4 className="font-body text-[#DEDEDE]">
                  Years of Experience
                </h4>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>
      <Projects></Projects>
      <div className="fixed flex flex-col items-center gap-10 bottom-0 left-0 pl-14 pb-14 z-99">
        <a href="https://github.com/knockoffduck">
          <FaGithub className="text-3xl text-[#DEDEDE] hover:text-[#44CCFF] transition-all duration-300" />
        </a>
        <FaLinkedin className="text-3xl text-[#DEDEDE] hover:text-[#44CCFF] transition-all duration-300" />

        <div className="w-[1px] h-24 bg-[#DEDEDE]"></div>
      </div>
    </div>
  );
}
