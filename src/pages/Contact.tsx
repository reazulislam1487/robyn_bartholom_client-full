import CommonWrapper from "@/common/CommonWrapper"
import ContactBanner from "@/components/contact/ContactBanner"
import ContactInfo from "@/components/contact/ContactInfo"
import SendMessage from "@/components/contact/SendMessage"

const Contact = () => {
  return (
    <div>
      <ContactBanner />
      <CommonWrapper>
        <div className="flex flex-col md:flex-row gap-8 justify-between items-start py-12 md:py-20">
          <SendMessage />
          <ContactInfo />
        </div>
      </CommonWrapper>
    </div>
  )
}

export default Contact