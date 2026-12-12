import { useState } from "react";
import {
  Sparkles, Search, ShoppingBag, Heart, User, Menu, Ruler,
  Camera, Palette, ArrowRight, Package, WandSparkles, Upload,
  CheckCircle2, X
} from "lucide-react";
import "./App.css";

const products = [
  { id: 1, name: "Floral Dream Kurti", price: "₹899", category: "Kurtis", color: "#ffe1eb", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=700" },
  { id: 2, name: "Elegant Party Wear", price: "₹1,499", category: "Dresses", color: "#e8dcff", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700" },
  { id: 3, name: "Classic Summer Style", price: "₹799", category: "Tops", color: "#ffedcf", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700" },
  { id: 4, name: "Royal Ethnic Look", price: "₹1,899", category: "Sarees", color: "#d9f5ed", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700" }
];
const categories = ["All", "Kurtis", "Dresses", "Tops", "Sarees"];

function App() {
  const [category, setCategory] = useState("All");
  const [liked, setLiked] = useState([]);
  const [page, setPage] = useState("Home");
  const [fabric, setFabric] = useState("Silk");
  const [colour, setColour] = useState("#ff6482");
  const [design, setDesign] = useState("Floral");
  const [photo, setPhoto] = useState(null);
  const [menu, setMenu] = useState(false);

  const goTo = (name) => {
    setPage(name); setMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const toggleLike = (id) => setLiked(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const filtered = category === "All" ? products : products.filter(p => p.category === category);

  return <div className="app">
    <div className="announcement">✨ Your style, your rules! Get 10% OFF your first custom outfit.</div>
    <header className="navbar">
      <div className="logo" onClick={() => goTo("Home")}><span className="logo-icon">✂</span> Smart<span>Stitch</span><sup>AI</sup></div>
      <nav className={menu ? "nav-links show" : "nav-links"}>
        {["Home", "Explore", "AI Studio", "Virtual Try-On", "My Orders"].map(item =>
          <button key={item} className={page === item ? "nav-active" : ""} onClick={() => goTo(item)}>{item}</button>)}
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" aria-label="Search" onClick={() => goTo("Explore")}><Search /></button>
        <button className="icon-btn" aria-label="Orders" onClick={() => goTo("My Orders")}><ShoppingBag /></button>
        <button className="icon-btn" aria-label="Profile" onClick={() => goTo("Profile")}><User /></button>
        <button className="icon-btn mobile-menu" aria-label="Menu" onClick={() => setMenu(!menu)}><Menu /></button>
      </div>
    </header>

    <main>
      {page === "Home" && <>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow"><Sparkles size={16}/> THE FUTURE OF FASHION</span>
            <h1>Wear Your<br/><span>Imagination.</span></h1>
            <p>Your dream outfit, designed by you and brought to life with the magic of AI and expert tailoring.</p>
            <div className="hero-buttons">
              <button className="primary-btn" onClick={() => goTo("Explore")}>Explore Fashion <ArrowRight size={18}/></button>
              <button className="outline-btn" onClick={() => goTo("AI Studio")}><WandSparkles size={18}/> Try AI Studio</button>
            </div>
            <div className="hero-note"><span>✦</span> Designed by you. Stitched with love.</div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000" alt="Fashion model"/>
            <div className="floating-card"><span className="floating-icon">💗</span><div><b>Made just for you</b><small>Your style, your creation</small></div></div>
            <div className="hero-sticker">STYLE<br/>YOUR<br/>WAY ✨</div>
          </div>
        </section>

        <section className="features">
          <div><span className="feature-icon pink"><WandSparkles/></span><b>AI Style Suggestions</b><small>Discover your style</small></div>
          <div><span className="feature-icon purple"><Camera/></span><b>Virtual Try-On</b><small>Preview your look</small></div>
          <div><span className="feature-icon yellow"><Ruler/></span><b>AI Measurements</b><small>Personalized fitting</small></div>
          <div><span className="feature-icon green"><Package/></span><b>Order Tracking</b><small>Track every stitch</small></div>
        </section>

        <section className="section">
          <div className="section-heading"><div><span className="eyebrow">FIND YOUR FAVOURITE</span><h2>Explore Collections <span>♡</span></h2></div><button className="text-btn" onClick={() => goTo("Explore")}>View all <ArrowRight size={17}/></button></div>
          <div className="category-grid">
            {[
              ["Kurtis","https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600","#ffe2eb"],
              ["Dresses","https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600","#e8dcff"],
              ["Sarees","https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600","#fff0ce"],
              ["Tops","https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600","#d8f4ed"]
            ].map(([name,image,bg]) => <div className="category-card" key={name} style={{background:bg}} onClick={() => {setCategory(name);goTo("Explore");}}><img src={image} alt={name}/><div><b>{name}</b><span>Explore now →</span></div></div>)}
          </div>
        </section>

        <section className="studio-banner"><div><span className="eyebrow">YOUR PERSONAL DESIGNER</span><h2>Dream it. Design it.<br/>Wear it.</h2><p>Create an outfit that is uniquely yours with our AI Style Studio.</p><button className="white-btn" onClick={() => goTo("AI Studio")}>Create my outfit <ArrowRight size={17}/></button></div><div className="banner-art">👗<span>✨</span></div></section>

        <section className="section">
          <div className="section-heading"><div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>Trending Designs <span>✦</span></h2></div><button className="text-btn" onClick={() => goTo("Explore")}>See all <ArrowRight size={17}/></button></div>
          <ProductGrid products={products} liked={liked} toggleLike={toggleLike}/>
        </section>
      </>}

      {page === "Explore" && <section className="section page-section">
        <span className="eyebrow">THE FASHION WORLD IS YOURS</span><h1 className="page-title">Find your <span>perfect look.</span></h1><p className="muted">Discover outfits that match your personality.</p>
        <div className="filter-row">{categories.map(c => <button className={category===c?"filter active-filter":"filter"} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div>
        <ProductGrid products={filtered} liked={liked} toggleLike={toggleLike}/>
      </section>}

      {page === "AI Studio" && <section className="section page-section">
        <span className="eyebrow">✦ YOUR CREATIVE SPACE</span><h1 className="page-title">AI Style <span>Studio.</span></h1><p className="muted">Customize your dream outfit, your way.</p>
        <div className="studio-layout">
          <div className="design-preview" style={{background:colour+"20"}}><div className="preview-sparkle">✦ ✨ ✦</div><div className="dress-emoji">👗</div><h3>Your Dream Outfit</h3><p>{design} design · {fabric} fabric</p><span className="colour-dot" style={{background:colour}}/></div>
          <div className="custom-panel"><h2><Palette/> Customize your style</h2>
            <label>Choose your fabric</label><div className="choice-row">{["Silk","Cotton","Linen","Georgette"].map(f=><button className={fabric===f?"choice selected":"choice"} onClick={()=>setFabric(f)} key={f}>{f}</button>)}</div>
            <label>Choose your colour</label><div className="colour-row">{["#ff6482","#8b5cf6","#ffb84d","#27c6b7","#ff8755","#333333","#e9a8c6"].map(c=><button key={c} aria-label={`Choose ${c}`} className={colour===c?"swatch chosen":"swatch"} style={{background:c}} onClick={()=>setColour(c)}/>)}</div>
            <label>Choose your design</label><div className="choice-row">{["Floral","Traditional","Minimal","Party Wear"].map(d=><button className={design===d?"choice selected":"choice"} onClick={()=>setDesign(d)} key={d}>{d}</button>)}</div>
            <button className="primary-btn full-btn" onClick={()=>alert("Your design preferences are selected! Connect an AI image-generation service for a real outfit preview.")}><Sparkles size={18}/> Create my design</button>
            <p className="hint">This is a design-selection demo. AI-generated garment previews require an AI service integration.</p>
          </div>
        </div>
      </section>}

      {page === "Virtual Try-On" && <section className="section page-section">
        <span className="eyebrow">SEE IT BEFORE YOU WEAR IT</span><h1 className="page-title">Virtual <span>Try-On.</span></h1><p className="muted">Upload your photo to get started with your virtual fitting experience.</p>
        <div className="upload-box"><Camera size={48}/><h2>Upload your photo</h2><p>Choose a clear, full-length photo for the best experience.</p>
          <label className="primary-btn upload-btn"><Upload size={18}/> Choose Photo<input type="file" accept="image/*" hidden onChange={e=>{if(e.target.files[0])setPhoto(URL.createObjectURL(e.target.files[0]));}}/></label>
          {photo && <div className="uploaded"><img src={photo} alt="Uploaded preview"/><p><CheckCircle2/> Photo uploaded successfully!</p><button className="text-btn" onClick={()=>setPhoto(null)}>Remove photo <X size={15}/></button></div>}
          <p className="hint">Photo preview only. Actual AI outfit replacement needs a virtual try-on model/API.</p>
        </div>
      </section>}

      {page === "My Orders" && <section className="section page-section"><span className="eyebrow">YOUR FASHION JOURNEY</span><h1 className="page-title">My <span>Orders.</span></h1><div className="empty-state"><div className="empty-icon"><ShoppingBag size={42}/></div><h2>Your wardrobe journey starts here!</h2><p>You haven't placed any orders yet.</p><button className="primary-btn" onClick={()=>goTo("Explore")}>Explore designs <ArrowRight size={17}/></button></div></section>}

      {page === "Profile" && <section className="section page-section"><span className="eyebrow">YOUR PERSONAL SPACE</span><h1 className="page-title">My <span>Profile.</span></h1><div className="empty-state"><User size={45}/><h2>Welcome to Smart Stitch-AI!</h2><p>Your saved designs and measurements will appear here.</p><button className="primary-btn" onClick={()=>goTo("AI Studio")}>Start designing</button></div></section>}
    </main>
    <footer><div className="footer-logo">✂ Smart<span>Stitch</span><sup>AI</sup></div><p>Fashion meets technology. Made with 💗 for your unique style.</p><p className="copyright">© 2026 Smart Stitch-AI · All rights reserved.</p></footer>
  </div>;
}

function ProductGrid({products,liked,toggleLike}) {
  return <div className="product-grid">{products.map(p=><article className="product-card" key={p.id}>
    <div className="product-image" style={{background:p.color}}><img src={p.image} alt={p.name}/><button className="like-btn" aria-label="Add to favourites" onClick={()=>toggleLike(p.id)}><Heart fill={liked.includes(p.id)?"#ff6482":"none"} color={liked.includes(p.id)?"#ff6482":"#444"}/></button><span className="product-tag">Trending ✨</span></div>
    <div className="product-info"><div><h3>{p.name}</h3><p>{p.category}</p></div><b>{p.price}</b></div>
    <button className="customize-btn" onClick={()=>alert(`Selected: ${p.name}. Connect your order backend to place an order.`)}>Customize outfit <ArrowRight size={16}/></button>
  </article>)}</div>;
}
export default App;