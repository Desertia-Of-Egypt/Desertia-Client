import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import FloatingButtons from '../components/FloatingButtons/FloatingButtons';

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '58px' }}>{children}</main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
