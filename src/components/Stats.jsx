const stats = [
  { value: '500+', label: 'Homes finished' },
  { value: '15 yrs', label: 'Warranty on materials' },
  { value: '45 days', label: 'Usual time to finish' },
  { value: '100%', label: 'Made by our own team' },
];

export default function Stats() {
  return (
    <div className="stats">
      <div className="wrap">
        {stats.map((stat) => (
          <div key={stat.label}>
            <b>{stat.value}</b>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
