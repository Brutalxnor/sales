import { useState } from "react";
import { IoCopyOutline } from "react-icons/io5";
import Lottie from "react-lottie";
import Image from "next/image";

import { cn } from "@/lib/utils";

import { BackgroundGradientAnimation } from "./GradientBg";
import GridGlobe from "./GridGlobe";
import animationData from "@/data/confetti.json";
import MagicButton from "../MagicButton";

const BentoGridItem = ({
  className,
  id,
  title,
  description,
  img,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  className?: string;
  id: number;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
  const leftLists = [
    "TypeScript",
    "JavaScript",
    "Next.js",
    "ReactJS",
    "Tailwind CSS",
    "Unity",
  ];
  const rightLists = ["Node.js", "MongoDB", "Redux", "GraphQL", "Express"];

  const [copied, setCopied] = useState(false);

  const defaultOptions = {
    loop: copied,
    autoplay: copied,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  const handleCopy = () => {
    const text = "ahmedmahmoud.au5@gmail.com";
    navigator.clipboard.writeText(text);
    setCopied(true);
  };

  return (
    <div
      className={cn(
        "row-span-1 relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none justify-between flex flex-col space-y-4 bg-global-color",
        className
      )}
    >
      <div className={`${id === 6 && "flex justify-center"} h-full`}>
        <div className="w-full h-full absolute">
          {img && (
            <Image
              src={img.startsWith("/") ? img : `/${img}`}
              alt={img}
              layout="fill"
              className={cn(imgClassName, "object-cover object-center")}
            />
          )}
        </div>
        <div
          className={`absolute right-0 -bottom-5 ${
            id === 5 && "w-full opacity-80"
          }`}
        >
          {spareImg && (
            <Image
              src={spareImg.startsWith("/") ? spareImg : `/${spareImg}`}
              alt={spareImg}
              layout="fill"
              className="object-cover object-center w-full h-full"
            />
          )}
        </div>
        {id === 6 && (
          <BackgroundGradientAnimation>
            <div className="absolute z-50 inset-0 flex items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl"></div>
          </BackgroundGradientAnimation>
        )}

        <div
          className={cn(
            titleClassName,
            "group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10"
          )}
        >
          <div className="font-sans font-extralight md:max-w-32 md:text-xs lg:text-base text-sm text-[#C1C2D3] z-10">
            {description}
          </div>
          <div
            className={`font-sans text-lg lg:text-3xl max-w-96 font-bold z-10`}
          >
            {title}
          </div>

          {id === 2 && <GridGlobe />}

          {id === 1 && (
            <div className="flex gap-2 w-fit absolute right-0 top-0 p-4">
              <div className="flex flex-col gap-2">
                {leftLists.map((item, i) => (
                  <span
                    key={i}
                    className="py-2 px-4 text-xs lg:text-base font-medium rounded-lg text-center bg-primary text-primary-foreground shadow-lg transform transition-transform hover:scale-105"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {rightLists.map((item, i) => (
                  <span
                    key={i}
                    className="py-2 px-4 text-xs lg:text-base font-medium rounded-lg text-center bg-secondary text-secondary-foreground shadow-lg transform transition-transform hover:scale-105"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {id === 6 && (
            <div className="mt-5 relative">
              <div
                className={`absolute -bottom-5 right-0 ${
                  copied ? "block" : "block"
                }`}
              >
                <Lottie options={defaultOptions} height={200} width={400} />
              </div>

              <MagicButton
                title={copied ? "Email is Copied!" : "Copy my email address"}
                icon={<IoCopyOutline />}
                position="left"
                handleClick={handleCopy}
                otherClasses="!bg-cards-color"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

const AboutMe = () => {
  return (
    <div className="p-10 text-white bg-black bg-opacity-50 rounded-lg shadow-lg">
      <h1 className="text-4xl font-bold mb-4">About Me</h1>
      <p className="text-lg mb-4">
        I&apos;m a tech enthusiast with a passion for development, constantly
        seeking to improve my tech stack. I prioritize client collaboration and
        open communication to ensure successful project outcomes.
      </p>
      <p className="text-lg mb-4">
        I have extensive experience in developing innovative software solutions,
        building e-commerce platforms, and engaging in affiliate marketing for
        products I am knowledgeable about. My skills include ReactJS, VueJS,
        NuxtJS, Express, Typescript, and GraphQL.
      </p>
      <p className="text-lg mb-4">
        Currently, I am focused on developing AI-driven solutions and viral
        marketing strategies to drive significant revenue. My short-term goal is
        to establish and scale multiple businesses, while my long-term objective
        is to achieve substantial wealth by expanding my portfolio of successful
        businesses.
      </p>
      <p className="text-lg mb-4">
        In addition to my professional pursuits, I enjoy working on game
        development projects, particularly using Unity and C#.
      </p>
    </div>
  );
};

export { BentoGridItem, AboutMe };
