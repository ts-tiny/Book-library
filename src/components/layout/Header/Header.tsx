import React from 'react';
import './Header.css';

interface NavItem {
  href: string;
  label: string;
}

interface HeaderProps {
  className?: string;
  onSearchClick?: () => void;
  onProfileClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  className = '',
  onSearchClick,
  onProfileClick
}) => {
  const navItems: NavItem[] = [
    { href: '#home', label: 'Trang chủ' },
    { href: '#books', label: 'Sách' },
    { href: '#about', label: 'Về chúng tôi' },
    { href: '#contact', label: 'Liên hệ' }
  ];

  const handleSearchClick = (): void => {
    if (onSearchClick) {
      onSearchClick();
    } else {
      console.log('Search clicked');
    }
  };

  const handleProfileClick = (): void => {
    if (onProfileClick) {
      onProfileClick();
    } else {
      console.log('Profile clicked');
    }
  };

  return (
    <header className={`header ${className}`}>
      <div className="header-container">
        <div className="header-logo">
          <h1>📚 Book Library</h1>
        </div>
        <nav className="header-nav">
          <ul className="nav-list">
            {navItems.map((item: NavItem, index: number) => (
              <li key={index} className="nav-item">
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <button
            className="btn-search"
            onClick={handleSearchClick}
            type="button"
            aria-label="Search"
          >
            🔍
          </button>
          <button
            className="btn-profile"
            onClick={handleProfileClick}
            type="button"
            aria-label="Profile"
          >
            👤
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
