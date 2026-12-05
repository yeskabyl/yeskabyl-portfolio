/**
 * Decorative page background: a masked grid and two slowly drifting glows
 * behind the hero. Pure CSS animation, paused for reduced-motion users.
 */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1200px] overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black_10%,transparent_75%)]" />
      <div className="animate-drift absolute -top-56 left-1/2 h-[620px] w-[min(980px,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(139_116_255/0.17),transparent)] blur-2xl" />
      <div className="animate-drift-slow absolute top-[38%] -right-48 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(110_150_255/0.08),transparent)] blur-2xl" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}
