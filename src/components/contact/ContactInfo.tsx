import { Mail, Phone, MapPin, Linkedin, Film, LucideIcon } from 'lucide-react';

type ContactDetail = {
  icon: LucideIcon;
  label: string;
  value: string;
  link: string | null;
};

type SocialLink = {
  icon: LucideIcon;
  label: string;
  bgColor: string;
  link: string;
};

const ContactInfo = () => {
  const contactDetails: ContactDetail[] = [
    {
      icon: Mail,
      label: "Email",
      value: "robyn@bartholomewconsulting.com",
      link: "mailto:robyn@bartholomewconsulting.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Des Moines, Iowa",
      link: null
    }
  ];

  const socialLinks : SocialLink[] = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      bgColor: "bg-blue-600 hover:bg-blue-700",
      link: "#"
    },
    {
      icon: Film,
      label: "IMDb",
      bgColor: "bg-yellow-500 hover:bg-yellow-600",
      link: "#"
    },
    {
      icon: Mail,
      label: "Email",
      bgColor: "bg-gray-600 hover:bg-gray-700",
      link: "mailto:robyn@bartholomewconsulting.com"
    }
  ];

  return (
    <div className="w-full md:w-1/4 mx-auto space-y-4">
      {/* Contact Information Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-5">
          Contact Information
        </h3>
        
        <div className="space-y-4">
          {contactDetails.map((item, index) => {
            const IconComponent = item.icon;
            const content = (
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                  <IconComponent className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-gray-900 wrap-break-word">
                    {item.value}
                  </p>
                </div>
              </div>
            );

            return item.link ? (
              <a 
                key={index}
                href={item.link}
                className="block hover:bg-gray-50 rounded-lg -mx-2 px-2 py-1 transition-colors"
              >
                {content}
              </a>
            ) : (
              <div key={index} className="-mx-2 px-2 py-1">
                {content}
              </div>
            );
          })}
        </div>
      </div>

      {/* Social Media Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Connect on Social Media
        </h3>
        
        <div className="space-y-3">
          {socialLinks.map((social, index) => {
            const IconComponent = social.icon;
            return (
              <a
                key={index}
                href={social.link}
                className={`flex items-center gap-3 ${social.bgColor} text-white rounded-lg px-4 py-3 transition-colors duration-200`}
              >
                <IconComponent className="w-5 h-5" />
                <span className="font-semibold text-sm">
                  {social.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;