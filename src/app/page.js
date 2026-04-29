import Banner from "@/components/Banner/Banner";
import Stats from "@/components/Stats/Stats";
import { LearningTips } from "@/components/Tips/Tips";
import { TopInstructors } from "@/components/Top_Instructor/TopInstructor";
import Image from "next/image";

export default function Home() {
  return (
   <>
    <Banner></Banner>
    <Stats></Stats>
    <LearningTips></LearningTips>
    <TopInstructors></TopInstructors>
   </>
  );
}
