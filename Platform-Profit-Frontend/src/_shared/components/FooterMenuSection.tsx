// FooterSection.tsx
import React from 'react';
import { Link } from 'react-router-dom';

interface LinkItem {
  text: string;
  href: string;
}

interface FooterSectionProps {
  title: string;
  links: LinkItem[];
}

const FooterSection: React.FC<FooterSectionProps> = ({ title, links }) => (
  <div className="flex flex-col gap-2">
    <h3 className="text-sm font-semibold text-white md:text-lg">{title}</h3>
    {links.map((link, index) => (
      <Link key={index} className="text-xs text-[#F6EAEA] md:text-sm" to={link.href}>
        • {link.text}
      </Link>
    ))}
  </div>
);

export default FooterSection;
