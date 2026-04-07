import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import InstitutionDashboard from "./pages/InstitutionDashboard";
import StudentProfiles from "./pages/StudentProfiles";
import ActionLibrary from "./pages/ActionLibrary";
import CompetitionConfig from "./pages/CompetitionConfig";
import AIScreening from "./pages/AIScreening";
import ExpertReview from "./pages/ExpertReview";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<InstitutionDashboard />} />
          <Route path="students" element={<StudentProfiles />} />
          <Route path="library" element={<ActionLibrary />} />
          <Route path="competition" element={<CompetitionConfig />} />
          <Route path="screening" element={<AIScreening />} />
          <Route path="review" element={<ExpertReview />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
