import { useEffect, useState } from "react";
import { Cursor } from "../components/Cursor";
import { Layout } from "../components/layout/Layout";
import { DesignPage } from "../pages/DesignPage";
import MetercubeCaseStudyPage from "../pages/MetercubeCaseStudyPage.jsx";
import IGappCaseStudyPage from "../pages/IGappCaseStudyPage/index.jsx";
import { PhotoPage } from "../pages/PhotoPage";
import { ResumePage } from "../pages/ResumePage";
import { ComingSoonPage } from "../pages/ComingSoonPage";
import RaydiusCaseStudyPage from "../pages/RaydiusCaseStudyPage.jsx";
import TradingAppCaseStudy from "../pages/TradingAppCaseStudyPage.jsx";
import Archives from "../pages/Archives.jsx";
import SobhaCaseStudy from "../pages/SobhaCaseStudy";
import BoxivaCaseStudy from "../pages/BoxivaCaseStudy";
import { HomePage } from "../pages/HomePage";
import { CaseStudiesPage } from "../pages/CaseStudiesPage";

const getRoute = () => {
  if (typeof window === "undefined") return "home";
  const pathname = window.location.pathname;
  if (pathname === "/metercube") return "metercube";
  if (pathname === "/igapp") return "igapp";
  if (pathname === "/raydius") return "raydius";
  if (pathname === "/sobha") return "sobha";
  if (pathname === "/tradingapp") return "tradingapp";
  if (pathname === "/photo") return "photo";
  if (pathname === "/resume") return "resume";
  if (pathname === "/archives") return "archives";
  if (pathname === "/comingsoon") return "comingsoon";
  if (pathname === "/boxiva") return "boxiva";
  if (pathname === "/") return "home";
  if (pathname === "/case-studies") return "case-studies";
  return "home";
};

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const handlePopState = () => setRoute(getRoute());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  const navigate = (path: string) => {
    const targetPath = path === "home" || path === "design" ? "/" : `/${path}`;
    if (targetPath !== window.location.pathname) {
      window.history.pushState(null, "", targetPath);
      setRoute(getRoute());
    }
  };

  return (
    <>
      <Cursor />
      <Layout currentRoute={route} onNavigate={navigate}>
        {route === "metercube" ? (
          <MetercubeCaseStudyPage />
        ) : route === "igapp" ? (
          <IGappCaseStudyPage />
        ) : route === "raydius" ? (
          <RaydiusCaseStudyPage />
        ) : route === "sobha" ? (
          <SobhaCaseStudy />
        ) : route === "tradingapp" ? (
          <TradingAppCaseStudy />
        ) : route === "comingsoon" ? (
          <ComingSoonPage
            title="Stay Tuned!"
            description="This page is coming soon. Check back for updates."
          />
        ) : route === "photo" ? (
          <PhotoPage />
        ) : route === "resume" ? (
          <ResumePage />
        ) : route === "archives" ? (
          <Archives />
        ) : route === "boxiva" ? (
          <BoxivaCaseStudy />
        ) : route === "home" ? (
          <HomePage onNavigate={navigate} />
        ) : route === "case-studies" ? (
          <CaseStudiesPage onNavigate={navigate} />
        ) : (
          <DesignPage onNavigate={navigate} />
        )}
      </Layout>
    </>
  );
}
