import ButtonGradient from "./assets/svg/ButtonGradient";
import './index.css';
import Header from "./components/Header";
import Collaboration from "./components/Collaboration";
import Footer from "./components/Footer";
import SendForm from "./components/SendForm";
import Updates from "./components/Updates";
import React from "react";
import IntegrationHub from "./components/IntegrationHub";
import AdminPanel from "./AdminPanel";
import DocumentationApp from "./components/DocumentationApp";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import UserNeuralTelemetryDynamic from './components/UserNeuralTelemetryDynamic';
import ActivityLog from "./components/ActivityLog";
import SystemStatusApp from "./components/SystemStatusApp";
import NotificationCenter from "./components/NotificationCenter";
import GlobalSearch from "./components/GlobalSearch";
import Farewell from "./components/Farewell";
import OpenGL from "./components/OpenGL";
import Accounts from "./components/Accounts";
import DarkMode from "./components/DarkMode";

function App() {
  return (

      <>
        <div className='pt-[4.75rem] lg:pt-[5-25.rem] overflow-hidden' >

            <Header />

            <DarkMode />

            <GlobalSearch />

            <DocumentationApp />

            <AnalyticsDashboard />

            <SystemStatusApp />

            <UserNeuralTelemetryDynamic />

            <OpenGL />

            <IntegrationHub />

            <Collaboration />

            <ActivityLog />

            <NotificationCenter />

            <Updates />

            <AdminPanel />

            <Accounts />

            <SendForm />

            <Farewell />

            <Footer />

        </div>
      </>
  );
}

export default App;
