import Certificates from "@/components/certificates/certificates";
import Education from "@/components/education/Education";
import Experience from "@/components/experience/Experience";
import Profile from "@/components/profile/Profile";
import Projects from "@/components/projects/Projects";
import Skills from "@/components/skills/Skills";

export default function Home() {
  return (
    <>
      <Profile />
      <Skills />
      <Projects />
      <Experience />
      <Certificates />
      <Education />
    </>
  );
}
