import { Footer } from "./Footer";
import { Motion } from "./Motion";
import { Navbar } from "./Navbar";
import { TopBar } from "./TopBar";

/** Everything that stays the same from page to page. */
export function PageShell({ current, children }: { current: string; children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="btn btn-royal fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <TopBar />
      <Navbar current={current} />
      <Motion>
        <main id="main">{children}</main>
        <Footer />
      </Motion>
    </>
  );
}
