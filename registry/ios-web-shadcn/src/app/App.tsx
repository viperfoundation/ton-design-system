import { NavProvider } from "./nav";
import { WorkbenchLayout } from "./components/WorkbenchLayout";

export default function App() {
  return (
    <NavProvider>
      <WorkbenchLayout />
    </NavProvider>
  );
}
