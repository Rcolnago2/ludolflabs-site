export function LogoMark() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ludolf Labs monogram"
    >
      {/* Left L — navy */}
      <rect x="6" y="6" width="7" height="22" fill="#062A4F" />
      <rect x="6" y="22" width="14" height="7" fill="#062A4F" />
      {/* Right L — gray, mirrored, sharing the vertical column space */}
      <rect x="27" y="12" width="7" height="17" fill="#B9BEC6" />
      <rect x="20" y="23" width="14" height="6" fill="#B9BEC6" />
    </svg>
  );
}
