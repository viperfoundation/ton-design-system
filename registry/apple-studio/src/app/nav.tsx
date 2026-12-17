import {
  type AnchorHTMLAttributes,
  type ReactNode,
  createContext,
  useContext,
  useState,
} from "react";

// No router on purpose (security tradeoff): react-router kept getting advisories. The demo switches screens with state.
type Nav = { path: string; go: (path: string) => void };

const NavContext = createContext<Nav>({ path: "/", go: () => {} });

export function NavProvider({ children }: { children: ReactNode }) {
  const [path, go] = useState("/");
  return <NavContext.Provider value={{ path, go }}>{children}</NavContext.Provider>;
}

export const useNav = () => useContext(NavContext);

export function Link({
  to,
  children,
  ...rest
}: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { go } = useNav();
  return (
    <a
      href="#"
      {...rest}
      onClick={(e) => {
        e.preventDefault();
        go(to);
      }}
    >
      {children}
    </a>
  );
}
