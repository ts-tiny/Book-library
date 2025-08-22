import React from 'react';
import './App.css';
import Header from './components/layout/Header';

const App: React.FC = () => {
  const handleSearchClick = (): void => {
    alert('Tính năng tìm kiếm sẽ được triển khai!');
  };

  const handleProfileClick = (): void => {
    alert('Trang hồ sơ sẽ được triển khai!');
  };

  return (
    <div className="App">
      <Header
        onSearchClick={handleSearchClick}
        onProfileClick={handleProfileClick}
      />
      <main className="main-content">
        <div className="welcome-section">
          <h2>Chào mừng đến với Thư viện Sách</h2>
          <p>Khám phá thế giới sách tuyệt vời cùng chúng tôi!</p>
        </div>
      </main>
    </div>
  );
};

export default App;
