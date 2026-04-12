import { Routes, Route } from "react-router-dom";
import Layout from "./app/Layout";
import Dashboard from "./modules/Dashboard";
import Events from "./modules/Events";
import Guests from "./modules/Guests";
import Credentials from "./modules/Credentials";
import Automations from "./modules/Automations";
import Settings from "./modules/Settings";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="events" element={<Events />} />
        <Route path="guests" element={<Guests />} />
        <Route path="credentials" element={<Credentials />} />
        <Route path="automations" element={<Automations />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;