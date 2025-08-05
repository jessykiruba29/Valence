// SidebarSkel.jsx
import './sidebarSkel.css';

const SidebarSkel = () => {
  return (
    <div className="skeleton-side">
      <div className="skeleton-header">
        <div className="flask" />
        <div className="label">Loading Lab Data...</div>
      </div>
      <div className="skeleton-list">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="skeleton-item">
            <div className="atom" />
            <div className="skeleton-bar" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SidebarSkel;
