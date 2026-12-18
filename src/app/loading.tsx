export default function Loading() {
  return (
    <main className="route-loading" aria-busy="true" aria-live="polite">
      <div className="route-loading-brand">rawan <span>hair</span>style</div>
      <div className="route-loading-mark" aria-hidden="true"><span /></div>
      <p>جارٍ تجهيز تجربتكِ…</p>
      <div className="route-loading-lines" aria-hidden="true">
        <i /><i /><i />
      </div>
    </main>
  );
}
