import { Outlet } from "react-router-dom";

import Header from "../components/Header"
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col scroll-smooth w-full overflow-x-clip bg-white">
      <header className="sticky top-0 z-50">
      <Header />
      <Navbar />
      </header>
      <main className="flex-1 pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0 ">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
