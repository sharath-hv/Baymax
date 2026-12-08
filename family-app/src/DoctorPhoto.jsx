// Dr. Priya's photo in a rounded rectangle, with a green dot when she is available.
// The file lives in public/images.
export default function DoctorPhoto({ width = 76, height = 92, available = false }) {
  const scale = 1.2;
  return (
    <span style={{ position: 'relative', display: 'block', flex: 'none', width, height }}>
      <span style={{ display: 'block', width, height, borderRadius: 12, overflow: 'hidden', background: '#e9e5dc' }}>
        <img
          src="/images/dr-priya.webp"
          alt=""
          style={{ display: 'block', width: width * scale, height: 'auto', marginLeft: -width * (scale - 1) / 2, marginTop: -2 }}
        />
      </span>
      {available && (
        <span aria-hidden="true" style={{ position: 'absolute', right: -4, bottom: -4, width: 16, height: 16, borderRadius: 8, background: '#4ade80', border: '3px solid var(--dot-ring)', boxSizing: 'border-box' }} />
      )}
    </span>
  );
}
