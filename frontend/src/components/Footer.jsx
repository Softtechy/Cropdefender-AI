import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <h1 className="credit">
        Created by <a href="#team">CropDefender AI Team</a> | All rights reserved &copy; {new Date().getFullYear()}
      </h1>
    </footer>
  );
}
