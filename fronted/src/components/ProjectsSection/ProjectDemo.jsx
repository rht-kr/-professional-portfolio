import { useState } from "react";
import { Heart, MessageCircle, Plus, ShoppingBag } from "lucide-react";

const shopItems = [
    { id: "sourdough", name: "Country Sourdough", detail: "Slow fermented · 750 g", price: 420, emoji: "🍞" },
    { id: "croissant", name: "Butter Croissant", detail: "Flaky · baked fresh", price: 160, emoji: "🥐" },
    { id: "cupcake", name: "Chocolate Cupcake", detail: "Cocoa · vanilla cream", price: 190, emoji: "🧁" },
];

const parkingSpots = [
    { id: "A1", state: "occupied" }, { id: "A2", state: "available" }, { id: "A3", state: "available" },
    { id: "B1", state: "available" }, { id: "B2", state: "occupied" }, { id: "B3", state: "available" },
    { id: "C1", state: "available" }, { id: "C2", state: "available" }, { id: "C3", state: "occupied" },
];

const SocialDemo = () => {
    const [liked, setLiked] = useState(false);
    const [following, setFollowing] = useState(false);

    return (
        <div className="local-demo social-demo">
            <div className="local-demo__topline"><span>YUWA · COMMUNITY FEED</span><span>UI CONCEPT</span></div>
            <article className="social-post">
                <header className="social-post__author">
                    <span className="social-avatar">A</span>
                    <span><strong>Aarav Mehta</strong><small>Bengaluru · 2 hours ago</small></span>
                    <button className="demo-small-button" type="button" onClick={() => setFollowing((value) => !value)}>{following ? "Following" : "Follow"}</button>
                </header>
                <div className="social-post__image" role="img" aria-label="A warm sunset over a city skyline"><span>Little moments, big memories.</span></div>
                <div className="social-post__actions">
                    <button className={liked ? "is-liked" : ""} type="button" onClick={() => setLiked((value) => !value)} aria-label={liked ? "Unlike post" : "Like post"}><Heart size={18} fill={liked ? "currentColor" : "none"} /> {liked ? 129 : 128}</button>
                    <span><MessageCircle size={18} /> 18 comments</span>
                </div>
                <p className="social-post__caption"><strong>aarav</strong> A quiet evening and a new perspective. What’s one small thing that made you smile today?</p>
                <p className="local-demo__note">Interactive preview: like and follow controls work locally. Sign in and publishing require the app backend.</p>
            </article>
        </div>
    );
};

const ShopDemo = () => {
    const [cart, setCart] = useState({});
    const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
    const total = shopItems.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0);

    return (
        <div className="local-demo shop-demo">
            <div className="local-demo__topline"><span>SWEET CRUMBS · FRESH BAKES</span><span className="shop-cart"><ShoppingBag size={15} /> {count} · ₹{total}</span></div>
            <div className="shop-demo__intro"><span>BAKED WITH CARE</span><h3>A little joy, freshly baked.</h3><p>Small-batch favourites, made fresh every morning.</p></div>
            <div className="shop-demo__products">
                {shopItems.map((item) => (
                    <article className="shop-product" key={item.id}>
                        <span className="shop-product__art" aria-hidden="true">{item.emoji}</span>
                        <strong>{item.name}</strong><small>{item.detail}</small>
                        <div><span>₹{item.price}</span><button className="demo-small-button" type="button" onClick={() => setCart((current) => ({ ...current, [item.id]: (current[item.id] || 0) + 1 }))}><Plus size={14} /> Add</button></div>
                    </article>
                ))}
            </div>
            <p className="local-demo__note">Interactive preview: add items to the cart. Checkout and order processing need the deployed backend.</p>
        </div>
    );
};

const ParkingDemo = () => {
    const [spots, setSpots] = useState(parkingSpots);
    const [selected, setSelected] = useState("");
    const available = spots.filter((spot) => spot.state === "available").length;

    const reserve = (id) => {
        setSelected(id);
        setSpots((current) => current.map((spot) => spot.id === id ? { ...spot, state: "reserved" } : spot));
    };

    return (
        <div className="local-demo parking-demo">
            <div className="local-demo__topline"><span>PARKING LOT · LIVE LAYOUT</span><span>{available} SPOTS AVAILABLE</span></div>
            <div className="parking-demo__summary"><div><small>LOCATION</small><strong>Central Plaza</strong></div><div><small>HOURLY RATE</small><strong>₹40 / hour</strong></div></div>
            <div className="parking-demo__lot" aria-label="Parking lot spots">
                {spots.map((spot) => (
                    <button key={spot.id} type="button" disabled={spot.state === "occupied" || spot.state === "reserved"} className={`parking-spot parking-spot--${spot.state}`} onClick={() => reserve(spot.id)} aria-label={`Spot ${spot.id}: ${spot.state}`}>
                        <span>{spot.state === "occupied" ? "🚘" : spot.state === "reserved" ? "✓" : "P"}</span>{spot.id}
                    </button>
                ))}
            </div>
            <div className="parking-demo__legend"><span><i className="parking-spot--available" /> Available</span><span><i className="parking-spot--occupied" /> Occupied</span><span><i className="parking-spot--reserved" /> Reserved</span></div>
            <p className="local-demo__note">{selected ? `Spot ${selected} reserved in this preview.` : "Choose an available spot to try a local reservation."} Reservations are not sent to a backend.</p>
        </div>
    );
};

const ProjectDemo = ({ project }) => {
    if (project.demoType === "social") return <SocialDemo />;
    if (project.demoType === "shop") return <ShopDemo />;
    if (project.demoType === "parking") return <ParkingDemo />;
    return null;
};

export default ProjectDemo;
