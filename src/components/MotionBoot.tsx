/**
 * Sets `html.motion` before first paint so hidden reveal states never flash
 * and, without JS, nothing is ever hidden. A Server Component on purpose:
 * it renders once on the server and is never re-rendered on the client, so
 * the inline script can't drift out of step with the DOM during hydration.
 */
export function MotionBoot() {
  return <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('motion')" }} />;
}
