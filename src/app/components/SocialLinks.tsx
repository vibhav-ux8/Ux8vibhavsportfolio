import { motion } from "motion/react";
import { LinkedinLogo, MediumLogo, XLogo } from "@phosphor-icons/react";

const socialLinks = [
  { href: "https://www.linkedin.com/in/vibhav-kamat-504460153/", label: "LinkedIn", Icon: LinkedinLogo },
  { href: "https://medium.com/@vibhav.ux8", label: "Medium", Icon: MediumLogo },
  { href: "https://x.com/vibhav_ux8", label: "X", Icon: XLogo },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      {socialLinks.map(({ href, label, Icon }) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Vibhav Kamat on ${label}`}
          title={label}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-background border-2 border-border text-foreground shadow-lg hover:border-foreground transition-colors"
        >
          <Icon size={24} weight="regular" />
        </motion.a>
      ))}
    </div>
  );
}
