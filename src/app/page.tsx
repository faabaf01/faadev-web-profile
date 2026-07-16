import EducationCard from "@/components/EducationCard";
import MenuBar from "@/components/MenuBar";
import ProjectSection from "@/components/ProjectSection";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-3xl font-bold">Hello</h1>
      <div className="sticky flex-nowrap top-4 z-50 bg-gray-500/20 backdrop-blur-md p-2 rounded-2xl">
        <MenuBar />
      </div>
      <div className="w-[80%] h-40 mt-20">
        <p className="text-center border-x-2 border-gray-300 px-4">
          &quot;Passionate about crafting efficient and scalable software
          solutions that drive innovation and deliver exceptional user
          experiences&quot;
        </p>
      </div>
      <h3 className="text-xl font-semibold">Projects</h3>
      <ProjectSection />
      <div className="w-[60%] gap-4">
        <h3 className="text-xl font-semibold">Education</h3>
        <EducationCard />
      </div>
    </div>
  );
}
