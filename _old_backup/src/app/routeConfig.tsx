import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Services } from "./pages/Services";
import { Facilities } from "./pages/Facilities";
import { Projects } from "./pages/Projects";
import { WhyUs } from "./pages/WhyUs";
import { Journal } from "./pages/Journal";
import { JournalPost } from "./pages/JournalPost";
import { Contact } from "./pages/Contact";
import { Layout } from "./components/Layout";
import { ServiceDetailWrapper } from "./pages/ServiceDetailWrapper";
import { FacilityDetailPage } from "./pages/FacilityDetailPage";
import { ComplianceDetailPage } from "./pages/ComplianceDetailPage";
import { AdminRoute } from "../admin/pages/AdminRoute";
import { Markets } from "./pages/Markets";

export const appRoutes = [
  { path: "/admin", Component: AdminRoute },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "services/:slug", Component: ServiceDetailWrapper },
      { path: "facilities", Component: Facilities },
      { path: "facilities/:facilityId", Component: FacilityDetailPage },
      { path: "compliance/:slug", Component: ComplianceDetailPage },
      { path: "projects", Component: Projects },
      { path: "why-us", Component: WhyUs },
      { path: "journal", Component: Journal },
      { path: "journal/:id", Component: JournalPost },
      { path: "contact", Component: Contact },
      { path: "markets/:region", Component: Markets },
    ],
  },
];
