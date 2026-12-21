// The three tail feathers from the logo, stretched across the page.
export default function Feathers({ className = '', to = 'var(--cream)' }) {
  return (
    <svg className={`feathers ${className}`} viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
      <path fill="var(--ochre)" d="M0 10C170 20 300 150 560 186C860 226 1180 176 1440 70V260H0Z" />
      <path fill="var(--cream)" d="M0 62C170 72 310 178 570 210C870 246 1190 204 1440 112V260H0Z" />
      <path fill="var(--vermilion)" d="M0 68C170 78 310 184 570 216C870 252 1190 210 1440 118V260H0Z" />
      <path fill="var(--cream)" d="M0 120C180 130 330 208 590 234C890 262 1200 232 1440 160V260H0Z" />
      <path fill="var(--marigold)" d="M0 126C180 136 330 214 590 240C890 268 1200 238 1440 166V260H0Z" />
      <path fill={to} d="M0 180C190 186 340 240 610 252C900 264 1210 254 1440 212V261H0Z" />
    </svg>
  );
}
