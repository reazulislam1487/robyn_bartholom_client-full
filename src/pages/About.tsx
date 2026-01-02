import AboutBanner from "@/components/about/AboutBanner";
import AreasOfExpertise from "@/components/about/AreasOfExpertise";
import CareerMilestone from "@/components/about/CareerMilestone";
import ConsultingServices from "@/components/about/ConsultingServices";
import NetworkCollaborations from "@/components/about/NetworkCollaborations";
import ProfessionalBackground from "@/components/about/ProfessionalBackground";

const About = () => {
  return (
    <div>
      <AboutBanner/>
      <ProfessionalBackground/>
      <CareerMilestone/>
      <AreasOfExpertise/>
      <ConsultingServices/>
      <NetworkCollaborations/>
    </div>
  );
};

export default About;
