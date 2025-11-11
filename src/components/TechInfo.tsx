import AnimatedContent from "@/blocks/Animations/AnimatedContent/AnimatedContent";

type Props = {
  link: string;
  name: string;
};

const TechInfo = ({ link, name }: Props) => {
  return (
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
      <div className="flex items-center gap-1">
        <img className="w-14 h-14" src={link} alt={name + " Icon"} />
        <h1 className=" text-2xl font-body">{name}</h1>
      </div>
    </AnimatedContent>
  );
};

export default TechInfo;
