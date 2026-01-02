import AddAuthenticity from "@/components/portfolio/AddAuthenticity"
import AllProjects from "@/components/portfolio/AllProjects"
import PortfolioBanner from "@/components/portfolio/PortfolioBanner"

const Portfolio = () => {
  return (
    <div>
      <PortfolioBanner />
      <AllProjects/>
      <AddAuthenticity/>
    </div>
  )
}

export default Portfolio