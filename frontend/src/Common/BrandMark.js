const BrandMark = ({ light = false }) => {
  const stroke = light ? '#f5efe6' : '#1f1a16';
  const accent = light ? '#c89d6c' : '#945628';

  return (
    <span className={`rb-brand${light ? ' rb-brand-light' : ''}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="24" height="24" rx="6" stroke={stroke} strokeWidth="1.6" />
        <path
          d="M9.5 22V14a4.5 4.5 0 0 1 9 0v8"
          stroke={accent}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <line x1="7" y1="22" x2="21" y2="22" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span>Room Booking</span>
    </span>
  );
};

export default BrandMark;
