/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { Dashboard } from "./components/Dashboard";
import { Attendance } from "./components/Attendance";
import { Reports } from "./components/Reports";
import { Corrections } from "./components/Corrections";
import { Holidays } from "./components/Holidays";
import { Devices } from "./components/Devices";
import { Settings } from "./components/Settings";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <Dashboard />;
      case "attendance": return <Attendance />;
      case "reports": return <Reports />;
      case "corrections": return <Corrections />;
      case "holidays": return <Holidays />;
      case "devices": return <Devices />;
      case "settings": return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 flex flex-col">
        <Header />
        {renderContent()}
      </main>
    </div>
  );
}
