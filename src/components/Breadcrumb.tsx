import React from 'react';

interface BreadcrumbProps {
  links: { label: string; href: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ links }) => {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex space-x-4">
        {links.map((link, idx) => (
          <li key={idx} className="flex items-center">
            <a
              href={link.href}
              className="text-blue-600 hover:underline"
              aria-current={idx === links.length - 1 ? 'page' : undefined}
            >
              {link.label}
            </a>
            {idx < links.length - 1 && <span className="mx-2">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
