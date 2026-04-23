import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Assessment } from "./pages/Assessment";
import { Results } from "./pages/Results";
import { Progress } from "./pages/Progress";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Profile } from "./pages/Profile";
import { ExamPrep } from "./pages/ExamPrep";
import { Resources } from "./pages/Resources";
import { Careers } from "./pages/Careers";
import { InterviewPrep } from "./pages/InterviewPrep";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/assessment",
    Component: Assessment,
  },
  {
    path: "/results",
    Component: Results,
  },
  {
    path: "/progress",
    Component: Progress,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/profile",
    Component: Profile,
  },
  {
    path: "/exam-prep",
    Component: ExamPrep,
  },
  {
    path: "/resources",
    Component: Resources,
  },
  {
    path: "/careers",
    Component: Careers,
  },
  {
    path: "/interview-prep",
    Component: InterviewPrep,
  },
]);
