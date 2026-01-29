import React from 'react';

interface BreadcrumbProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ currentPath, onNavigate }) => {
  const parts = currentPath === '/' ? [''] : currentPath.split('/').filter(Boolean);

  const handleClick = (index: number) => {
    if (index === -1) {
      onNavigate('/');
    } else {
      const path = '/' + parts.slice(0, index + 1).join('/');
      onNavigate(path);
    }
  };

  return (
    <div className="breadcrumb">
      <span className="breadcrumb-item" onClick={() => handleClick(-1)}>
        Home
      </span>
      {parts.map((part, index) => (
        <React.Fragment key={index}>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-item" onClick={() => handleClick(index)}>
            {part}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
};

export default Breadcrumb;
