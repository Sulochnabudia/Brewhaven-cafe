import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const name = user?.displayName || user?.email?.split("@")[0] || "Coffee Lover";
    const initial = name.charAt(0).toUpperCase();

    async function handleLogout() {
        await logout();
        navigate("/");
    }

    return (
        <div className="auth-page">
            <div className="dashboard-card">
                <h2>Welcome, {name}!</h2>
                <p className="muted">Your BrewHaven Rewards &amp; Orders</p>

                <div className="profile-banner">
                    {user?.photoURL ? (
                        <img src={user.photoURL} alt={name} className="avatar-lg" />
                    ) : (
                        <div className="avatar-lg">{initial}</div>
                    )}
                    <div>
                        <h4>{name}</h4>
                        <p className="muted" style={{ marginBottom: "6px" }}>{user?.email}</p>
                        <span className="status-badge">✓ Verified Member</span>
                    </div>
                </div>

                <div className="bookings-box">
                    <h3>Recent Cafe Orders</h3>
                    <div className="booking-item">
                        <span>Caramel Macchiato + Croissant</span>
                        <span className="time-tag">Completed</span>
                    </div>
                    <div className="booking-item">
                        <span>Hazelnut Cold Brew</span>
                        <span className="time-tag">Ready for Pickup</span>
                    </div>
                </div>

                <button onClick={handleLogout} className="btn-outline full">
                    Logout
                </button>
            </div>
        </div>
    );
}