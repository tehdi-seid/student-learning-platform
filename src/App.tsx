import LandingPage from "@/pages/LandingPage";
import DashboardPage from "@/pages/DashboardPage";

// No routing library or state this week: switch pages by changing this one constant.
const PAGE: "landing" | "dashboard" = "landing";

export default function App() {
  return PAGE === "landing" ? <LandingPage /> : <DashboardPage />;
}
