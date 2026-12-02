
function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-card-content">
        <p>{title}</p>
        <h2>{value}</h2>
        <span>{description}</span>
      </div>

      <div className="stat-card-icon">
        <Icon size={26} />
      </div>
    </div>
  );
}

export default StatCard;
