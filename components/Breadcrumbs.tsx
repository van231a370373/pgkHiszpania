import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <nav className="text-sm text-gray-500 px-4 sm:px-6 lg:px-8 py-4 bg-gray-100">
      <ol className="list-none p-0 inline-flex">
        <li className="flex items-center">
          <Link to="/" className="text-pgk-blue hover:text-pgk-gold">Home</Link>
          {pathnames.length > 0 && <span className="mx-2">/</span>}
        </li>
        {pathnames.map((value, index) => {
          const last = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;
          const displayName = value.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()); // Capitalize and replace hyphens

          return (
            <li key={to} className="flex items-center">
              {last ? (
                <span className="text-gray-700">{displayName}</span>
              ) : (
                <Link to={to} className="text-pgk-blue hover:text-pgk-gold">
                  {displayName}
                </Link>
              )}
              {!last && <span className="mx-2">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
