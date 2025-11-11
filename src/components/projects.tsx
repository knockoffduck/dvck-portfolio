import AnimatedContent from "@/blocks/Animations/AnimatedContent/AnimatedContent";
import CircularText from "@/blocks/TextAnimations/CircularText/CircularText";
import TechInfo from "./TechInfo";

const Projects = () => {
  return (
    <section className="w-full h-screen flex flex-col pl-72 gap-16">
      <AnimatedContent
        distance={150}
        direction="vertical"
        reverse={false}
        config={{ tension: 80, friction: 20 }}
        initialOpacity={0.2}
        animateOpacity
        scale={1}
        threshold={0.1}
      >
        <div className="pt-16  flex items-center gap-4 w-fit">
          <CircularText
            text="MY*TECH*STACK*"
            onHover="speedUp"
            spinDuration={20}
            className=""
          ></CircularText>
          <h1 className="text-2xl  text-[#DEDEDE] w-fit">My Tech Stack</h1>
        </div>
      </AnimatedContent>
      <div className="flex font-display text-5xl text-[#DEDEDE]">
        <AnimatedContent
          distance={150}
          direction="vertical"
          reverse={false}
          config={{ tension: 80, friction: 20 }}
          initialOpacity={0.2}
          animateOpacity
          scale={1}
          threshold={0.1}
        >
          <div className="flex">
            <h1 className="opacity-80 leading-tight w-48">FRONTEND</h1>
          </div>
        </AnimatedContent>

        <div className="ml-72 flex gap-10 w-full flex-wrap">
          <TechInfo
            name="Typescript"
            link="https://img.icons8.com/?size=100&id=uJM6fQYqDaZK&format=png&color=000000"
          ></TechInfo>
          <TechInfo
            name="Javascript"
            link="https://img.icons8.com/?size=100&id=108784&format=png&color=000000"
          ></TechInfo>
          <TechInfo
            name="Tailwind"
            link="https://img.icons8.com/?size=100&id=x7XMNGh2vdqA&format=png&color=000000"
          ></TechInfo>
          <TechInfo
            name="Next.js"
            link="https://img.icons8.com/?size=100&id=MWiBjkuHeMVq&format=png&color=000000"
          ></TechInfo>

          <TechInfo
            name="React"
            link="https://img.icons8.com/?size=100&id=NfbyHexzVEDk&format=png&color=000000"
          ></TechInfo>
        </div>
      </div>
      <div className="flex font-display text-5xl text-[#DEDEDE]">
        <AnimatedContent
          distance={150}
          direction="vertical"
          reverse={false}
          config={{ tension: 80, friction: 20 }}
          initialOpacity={0.2}
          animateOpacity
          scale={1}
          threshold={0.1}
        >
          <div className="flex">
            <h1 className="opacity-80 leading-tight w-48">BACKEND</h1>
          </div>
        </AnimatedContent>
        <div className="ml-72 flex gap-10 w-full flex-wrap">
          <TechInfo
            name="Hono.js"
            link="https://assets.streamlinehq.com/image/private/w_100,h_100,ar_1/f_auto/v1/icons/3/hono-6ge6rolcrcsqnvk7r685s.png/hono-lni310gpnzm7h0sumu9xrk.png?_a=DATAdtAAZAA0"
          ></TechInfo>
          <TechInfo
            name="Node.js"
            link="https://img.icons8.com/?size=100&id=hsPbhkOH4FMe&format=png&color=000000"
          ></TechInfo>
          <TechInfo
            name="Bun.js"
            link="https://assets.streamlinehq.com/image/private/w_100,h_100,ar_1/f_auto/v1/icons/1/bun-t6gwoe8uwtnplihsl53cd.png/bun-lymih4mji97rtt8hlblnf.png?_a=DATAdtAAZAA0"
          ></TechInfo>
          <TechInfo
            name="Python"
            link="https://img.icons8.com/?size=100&id=13441&format=png&color=000000"
          ></TechInfo>
        </div>
      </div>
      <div className="flex font-display text-5xl text-[#DEDEDE]">
        <AnimatedContent
          distance={150}
          direction="vertical"
          reverse={false}
          config={{ tension: 80, friction: 20 }}
          initialOpacity={0.2}
          animateOpacity
          scale={1}
          threshold={0.1}
        >
          <div className="flex">
            <h1 className="opacity-80 leading-tight w-48">DATABASE</h1>
          </div>
        </AnimatedContent>
        <div className="ml-72 flex gap-10 w-full flex-wrap">
          <TechInfo
            name="PostgreSQL"
            link="https://img.icons8.com/?size=100&id=38561&format=png&color=000000"
          ></TechInfo>
          <TechInfo
            name="DrizzleORM"
            link="https://avatars.githubusercontent.com/u/108468352?s=100&v=4"
          ></TechInfo>
          <TechInfo
            name="Supabase"
            link="https://img.icons8.com/?size=100&id=grZaE9tjqDyr&format=png&color=000000"
          ></TechInfo>
        </div>
      </div>
    </section>
  );
};

export default Projects;
