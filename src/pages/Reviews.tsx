import ClientSays from "@/components/reviews/ClientSays";
import ReviewBanner from "@/components/reviews/ReviewBanner";
import ShareExperience from "@/components/reviews/ShareExperience";
import WorkTogether from "@/components/reviews/WorkTogether";

const Reviews = () => {
  return (
    <div>
        <ReviewBanner/>
        <ClientSays/>
        <ShareExperience/>
        <WorkTogether/>
    </div>
  )
}

export default Reviews;