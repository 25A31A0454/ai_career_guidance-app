import { RouterProvider } from "react-router";
import { router } from "./routes";
import { AuthProvider } from "./contexts/AuthContext";
import { AIChatbot } from "./components/AIChatbot";

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <AIChatbot />
    </AuthProvider>
  );
}