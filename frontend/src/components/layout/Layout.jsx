import Navbar from './Navbar';
import Footer from './Footer';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';

export default function Layout({ children }) {
  const darkMode = useSelector(state => state.ui.darkMode);

  useEffect(() => {
    document.body.classList.toggle('light-mode', !darkMode);
  }, [darkMode]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
