export default function Horizon({ background }: { background: string }) {
  return (
    <div className="horizon" aria-hidden="true">
      <svg
        viewBox="0 0 1400 60"
        preserveAspectRatio="none"
        style={{ height: 44, background }}
      >
        <path
          d="M0,30 C120,10 240,50 360,28 C480,8 600,45 720,26 C840,10 960,48 1080,30 C1200,12 1320,44 1400,28"
          fill="none"
          stroke="#C79A3E"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
}
