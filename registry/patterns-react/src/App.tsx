import { Suspense, lazy } from "react";
import "./theme";
import { useCore } from "./hooks/useCore";

// No router on purpose (security tradeoff): react-router kept getting advisories, so the demos are one page.
const V2Component = lazy(() =>
  import("./v2/src/app.jsx").then((module) => ({
    default: module.V2Component ?? module.default,
  }))
);

const App = () => {
  useCore();

  return (
    <Suspense fallback={null}>
      <V2Component />
    </Suspense>
  );
};

export default App;
