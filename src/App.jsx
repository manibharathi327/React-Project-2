import React, { useState, useMemo } from "react";

/* ---------------------------------------------------------------
   DATA
--------------------------------------------------------------- */
const BRANDS = [
  { name: "Apple", logo: "🍎" },
  { name: "Samsung", logo: "🌌" },
  { name: "OPPO", logo: "🟢" },
  { name: "Vivo", logo: "🔵" },
  { name: "OnePlus", logo: "1️⃣" },
  { name: "Nothing", logo: "⚪" },
  { name: "Xiaomi", logo: "🟠" },
  { name: "Realme", logo: "🟡" },
];

const MODELS = {
  Apple: [
    { name: "iPhone 14", base: 38000 },
    { name: "iPhone 13", base: 28000 },
    { name: "iPhone 12", base: 21000 },
    { name: "iPhone 11", base: 15000 },
    { name: "iPhone SE (2020)", base: 9000 },
  ],
  Samsung: [
    { name: "Galaxy S23", base: 32000 },
    { name: "Galaxy S21", base: 20000 },
    { name: "Galaxy M34", base: 9000 },
    { name: "Galaxy A54", base: 11000 },
  ],
  OPPO: [
    { name: "Reno 10", base: 14000 },
    { name: "F23", base: 9500 },
    { name: "A78", base: 7000 },
  ],
  Vivo: [
    { name: "V29", base: 13000 },
    { name: "Y100", base: 8000 },
    { name: "T2", base: 6500 },
  ],
  OnePlus: [
    { name: "OnePlus 11", base: 22000 },
    { name: "OnePlus 9", base: 14000 },
    { name: "Nord CE 3", base: 8500 },
  ],
  Nothing: [
    { name: "Phone (2)", base: 16000 },
    { name: "Phone (1)", base: 11000 },
  ],
  Xiaomi: [
    { name: "13 Pro", base: 18000 },
    { name: "Redmi Note 12", base: 6500 },
    { name: "Poco X5", base: 7500 },
  ],
  Realme: [
    { name: "GT Neo 5", base: 12000 },
    { name: "Narzo 60", base: 6000 },
  ],
};

const STORAGE_OPTIONS = [
  { label: "64 GB", mult: 1 },
  { label: "128 GB", mult: 1.12 },
  { label: "256 GB", mult: 1.25 },
  { label: "512 GB", mult: 1.4 },
];

const QUESTIONS = [
  {
    key: "screen",
    title: "How's the screen?",
    options: [
      { label: "Flawless — no scratches at all", deduct: 0 },
      { label: "Minor scratches, not visible when on", deduct: 0.08 },
      { label: "Visible scratches or a small crack", deduct: 0.25 },
      { label: "Cracked / not working properly", deduct: 0.55 },
    ],
  },
  {
    key: "body",
    title: "How does the body look?",
    options: [
      { label: "Like new, no dents or scratches", deduct: 0 },
      { label: "Light wear, barely noticeable", deduct: 0.05 },
      { label: "Visible dents or scratches", deduct: 0.15 },
      { label: "Bent or heavily damaged", deduct: 0.35 },
    ],
  },
  {
    key: "battery",
    title: "How's the battery health?",
    options: [
      { label: "Excellent — lasts a full day", deduct: 0 },
      { label: "Good — slightly faster drain", deduct: 0.05 },
      { label: "Needs charging often", deduct: 0.15 },
    ],
  },
  {
    key: "switchesOn",
    title: "Does the device switch on and work fine?",
    options: [
      { label: "Yes, everything works perfectly", deduct: 0 },
      { label: "Turns on, but has some issues (camera/speaker/etc.)", deduct: 0.2 },
      { label: "Doesn't switch on", deduct: 0.6 },
    ],
  },
  {
    key: "accessories",
    title: "What's included in the box?",
    options: [
      { label: "Box, charger & all accessories", deduct: 0 },
      { label: "Only the device", deduct: 0.03 },
    ],
  },
];

const TIME_SLOTS = ["10:00 AM – 12:00 PM", "12:00 PM – 2:00 PM", "2:00 PM – 4:00 PM", "4:00 PM – 6:00 PM", "6:00 PM – 8:00 PM"];

/* ---------------------------------------------------------------
   THEME — Cashify-style: deep black header, signature green, white cards
--------------------------------------------------------------- */
const C = {
  ink: "#101418",
  paper: "#F4F6F5",
  green: "#11B27D",
  greenDark: "#0A8F62",
  greenPale: "#E3F8EF",
  amber: "#FFB020",
  red: "#E14B4B",
  line: "#E2E6E4",
  gray: "#6E7670",
  black: "#15191C",
  white: "#FFFFFF",
  teal: "#1DC8B8",
  navy: "#2B1B2E",
  blue: "#1F4FE0",
};

const NAV_ITEMS = [
  "Sell Phone",
  "Sell Gadgets",
  "Buy Refurbished Devices",
  "Find New Gadget",
  "Buy Laptop",
  "Cashify Store",
  "More",
];

const SERVICES = [
  { icon: "💵", label: "Sell Mobile" },
  { icon: "💻", label: "Sell Laptop" },
  { icon: "🔁", label: "Exchange" },
  { icon: "💻", label: "Buy Laptop" },
  { icon: "🔧", label: "Mobile Repair" },
  { icon: "🛠️", label: "Laptop Repair" },
  { icon: "📱", label: "Buy Refurbished" },
  { icon: "🏬", label: "Cashify Store" },
];

const FONT = "'Inter','Segoe UI',system-ui,-apple-system,sans-serif";

/* ---------------------------------------------------------------
   SMALL UI HELPERS
--------------------------------------------------------------- */
function Field({ label, ...props }) {
  return (
    <div style={{ marginTop: 16 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.ink, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
        {label}
      </label>
      <input
        {...props}
        style={{
          width: "100%",
          padding: "12px 13px",
          border: `1.5px solid ${C.line}`,
          borderRadius: 10,
          fontSize: 15,
          fontFamily: FONT,
          background: C.white,
          color: C.ink,
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}

function Btn({ children, onClick, variant = "primary", style, disabled }) {
  const base = {
    display: "inline-block",
    padding: "13px 20px",
    borderRadius: 10,
    border: "none",
    fontSize: 15,
    fontWeight: 700,
    cursor: disabled ? "not-allowed" : "pointer",
    fontFamily: FONT,
    opacity: disabled ? 0.5 : 1,
  };
  const variants = {
    primary: { background: C.green, color: "#fff" },
    dark: { background: C.black, color: "#fff" },
    ghost: { background: "transparent", border: `1.5px solid ${C.line}`, color: C.ink },
    light: { background: "#fff", color: C.greenDark },
  };
  return (
    <button disabled={disabled} onClick={disabled ? undefined : onClick} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

function Card({ children, maxWidth = 440 }) {
  return (
    <div
      style={{
        background: C.white,
        border: `1px solid ${C.line}`,
        borderRadius: 16,
        width: "100%",
        maxWidth,
        padding: "34px 30px",
        boxShadow: "0 2px 12px rgba(16,20,24,0.05)",
        boxSizing: "border-box",
      }}
    >
      {children}
    </div>
  );
}

function Logo({ dark }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <div style={{ width: 30, height: 30, borderRadius: 8, background: C.green, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 15 }}>
        R
      </div>
      <div style={{ fontSize: 18, fontWeight: 800, color: dark ? "#fff" : C.ink, letterSpacing: "-0.02em" }}>
        ReCircle<span style={{ color: C.green }}>.</span>
      </div>
    </div>
  );
}

function ProgressDots({ step, total }) {
  return (
    <div style={{ display: "flex", gap: 6, marginBottom: 22 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{ height: 4, flex: 1, borderRadius: 4, background: i <= step ? C.green : C.line, transition: "background .2s" }} />
      ))}
    </div>
  );
}

function fmt(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

/* ---------------------------------------------------------------
   MAIN APP
--------------------------------------------------------------- */
export default function App() {
  const [screen, setScreen] = useState("login");
  const [role, setRole] = useState(null); // customer | admin
  const [profile, setProfile] = useState(null);

  const [customers, setCustomers] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [orders, setOrders] = useState([]); // completed sell requests

  // -------- login --------
  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginErr, setLoginErr] = useState("");

  function doLogin() {
    if (!loginId.trim() || !loginPass.trim()) {
      setLoginErr("Please enter both fields to continue.");
      return;
    }
    setLoginErr("");
    setScreen("role");
  }

  // -------- customer profile form --------
  const [cName, setCName] = useState("");
  const [cAddress, setCAddress] = useState("");
  const [cDistrict, setCDistrict] = useState("");
  const [cPincode, setCPincode] = useState("");
  const [cMobile, setCMobile] = useState("");
  const [cErr, setCErr] = useState("");

  function submitCustomerProfile() {
    if (!cName.trim() || !cAddress.trim() || !cDistrict.trim() || !cPincode.trim() || !cMobile.trim()) {
      setCErr("Please fill in every field.");
      return;
    }
    if (!/^\d{6}$/.test(cPincode.trim())) return setCErr("Pincode must be exactly 6 digits.");
    if (!/^\d{10}$/.test(cMobile.trim())) return setCErr("Mobile number must be exactly 10 digits.");
    setCErr("");
    const record = { name: cName.trim(), address: cAddress.trim(), district: cDistrict.trim(), pincode: cPincode.trim(), mobile: cMobile.trim(), createdAt: new Date().toISOString() };
    setCustomers((p) => [...p, record]);
    setProfile(record);
    setRole("customer");
    setScreen("home");
  }

  // -------- admin profile form --------
  const [aBrand, setABrand] = useState("");
  const [aName, setAName] = useState("");
  const [aAddress, setAAddress] = useState("");
  const [aPhone, setAPhone] = useState("");
  const [aCountry, setACountry] = useState("India");
  const [aState, setAState] = useState("");
  const [aErr, setAErr] = useState("");

  function submitAdminProfile() {
    if (!aBrand || !aName.trim() || !aAddress.trim() || !aPhone.trim() || !aCountry.trim() || !aState.trim()) return setAErr("Please fill in every field.");
    if (!/^\d{10}$/.test(aPhone.trim())) return setAErr("Phone number must be exactly 10 digits.");
    setAErr("");
    const record = { brand: aBrand, name: aName.trim(), address: aAddress.trim(), phone: aPhone.trim(), country: aCountry.trim(), state: aState.trim(), createdAt: new Date().toISOString() };
    setAdmins((p) => [...p, record]);
    setProfile(record);
    setRole("admin");
    setScreen("home");
  }

  // -------- sell flow state --------
  const [sellBrand, setSellBrand] = useState(null);
  const [sellModel, setSellModel] = useState(null);
  const [sellStorage, setSellStorage] = useState(null);
  const [answers, setAnswers] = useState({});
  const [qIndex, setQIndex] = useState(0);
  const [pickupSlot, setPickupSlot] = useState(null);
  const [pickupDate, setPickupDate] = useState("");

  const estimatedPrice = useMemo(() => {
    if (!sellModel || !sellStorage) return 0;
    let price = sellModel.base * sellStorage.mult;
    Object.values(answers).forEach((d) => (price -= price * d));
    return Math.max(price, 800);
  }, [sellModel, sellStorage, answers]);

  function resetSellFlow() {
    setSellBrand(null);
    setSellModel(null);
    setSellStorage(null);
    setAnswers({});
    setQIndex(0);
    setPickupSlot(null);
    setPickupDate("");
  }

  function startSell() {
    resetSellFlow();
    setScreen("sell-brand");
  }

  function answerQuestion(deduct) {
    const key = QUESTIONS[qIndex].key;
    setAnswers((a) => ({ ...a, [key]: deduct }));
    if (qIndex + 1 < QUESTIONS.length) {
      setQIndex(qIndex + 1);
    } else {
      setScreen("sell-quote");
    }
  }

  function confirmPickup() {
    if (!pickupDate || !pickupSlot) return;
    const order = {
      id: "RC" + Math.floor(100000 + Math.random() * 900000),
      customerName: profile?.name || "Guest",
      mobile: profile?.mobile || "—",
      brand: sellBrand.name,
      model: sellModel.name,
      storage: sellStorage.label,
      price: Math.round(estimatedPrice),
      pickupDate,
      pickupSlot,
      createdAt: new Date().toISOString(),
    };
    setOrders((o) => [...o, order]);
    setScreen("sell-confirm");
  }

  /* ---------------- layout wrapper for auth-style screens ---------------- */
  function AuthScreen({ children, maxWidth }) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, background: C.paper, fontFamily: FONT, color: C.ink }}>
        <Card maxWidth={maxWidth}>{children}</Card>
      </div>
    );
  }

  /* ================= LOGIN ================= */
  if (screen === "login") {
    return (
      <AuthScreen>
        <div style={{ marginBottom: 26 }}>
          <Logo />
        </div>
        <h1 style={{ fontSize: 23, margin: "0 0 6px", fontWeight: 800 }}>Welcome back</h1>
        <p style={{ margin: "0 0 24px", color: C.gray, fontSize: 14.5, lineHeight: 1.5 }}>Log in to sell your old gadgets or manage brand listings.</p>
        <Field label="Mobile number or email" type="text" placeholder="e.g. 98765 43210" value={loginId} onChange={(e) => setLoginId(e.target.value)} />
        <Field label="Password" type="password" placeholder="Enter any password to continue" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} />
        <div style={{ color: C.red, fontSize: 13, marginTop: 10, minHeight: 14 }}>{loginErr}</div>
        <Btn onClick={doLogin} style={{ width: "100%", marginTop: 18 }}>Log in</Btn>
        <div style={{ textAlign: "center", marginTop: 18, fontSize: 13, color: C.gray }}>New here? Just log in — no account needed for this demo.</div>
      </AuthScreen>
    );
  }

  /* ================= ROLE SELECT ================= */
  if (screen === "role") {
    return (
      <AuthScreen maxWidth={480}>
        <div style={{ marginBottom: 26 }}>
          <Logo />
        </div>
        <h1 style={{ fontSize: 22, margin: "0 0 6px", fontWeight: 800 }}>How would you like to continue?</h1>
        <p style={{ margin: "0 0 24px", color: C.gray, fontSize: 14.5, lineHeight: 1.5 }}>Tell us who you are so we can set things up right.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {[
            { id: "customer", icon: "🙋", label: "Customer", desc: "Sell your old phone" },
            { id: "admin", icon: "🏢", label: "Admin", desc: "Manage brand listings" },
          ].map((r) => (
            <div
              key={r.id}
              onClick={() => setScreen(r.id === "customer" ? "customer-form" : "admin-form")}
              style={{ border: `1.5px solid ${C.line}`, borderRadius: 14, padding: "24px 14px", textAlign: "center", cursor: "pointer", background: C.white }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = C.green; e.currentTarget.style.background = C.greenPale; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = C.line; e.currentTarget.style.background = C.white; }}
            >
              <div style={{ fontSize: 30, marginBottom: 10 }}>{r.icon}</div>
              <div style={{ fontWeight: 800, fontSize: 15 }}>{r.label}</div>
              <div style={{ fontSize: 12, color: C.gray, marginTop: 4 }}>{r.desc}</div>
            </div>
          ))}
        </div>
      </AuthScreen>
    );
  }

  /* ================= CUSTOMER PROFILE FORM ================= */
  if (screen === "customer-form") {
    return (
      <AuthScreen>
        <span onClick={() => setScreen("role")} style={{ fontSize: 13, color: C.gray, cursor: "pointer", display: "inline-block", marginBottom: 14 }}>← Back</span>
        <h1 style={{ fontSize: 22, margin: "0 0 6px", fontWeight: 800 }}>Tell us about yourself</h1>
        <p style={{ margin: "0 0 22px", color: C.gray, fontSize: 14.5, lineHeight: 1.5 }}>We'll use these details to schedule your pickup.</p>
        <Field label="Full name" value={cName} onChange={(e) => setCName(e.target.value)} placeholder="e.g. Aravind Kumar" />
        <Field label="Address" value={cAddress} onChange={(e) => setCAddress(e.target.value)} placeholder="House no., street, area" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="District" value={cDistrict} onChange={(e) => setCDistrict(e.target.value)} placeholder="e.g. Coimbatore" />
          <Field label="Pincode" value={cPincode} onChange={(e) => setCPincode(e.target.value)} placeholder="6-digit" maxLength={6} />
        </div>
        <Field label="Mobile number" value={cMobile} onChange={(e) => setCMobile(e.target.value)} placeholder="10-digit" maxLength={10} />
        <div style={{ color: C.red, fontSize: 13, marginTop: 10, minHeight: 14 }}>{cErr}</div>
        <Btn onClick={submitCustomerProfile} style={{ width: "100%", marginTop: 18 }}>Continue to ReCircle</Btn>
      </AuthScreen>
    );
  }

  /* ================= ADMIN PROFILE FORM ================= */
  if (screen === "admin-form") {
    return (
      <AuthScreen>
        <span onClick={() => setScreen("role")} style={{ fontSize: 13, color: C.gray, cursor: "pointer", display: "inline-block", marginBottom: 14 }}>← Back</span>
        <h1 style={{ fontSize: 22, margin: "0 0 6px", fontWeight: 800 }}>Register your brand desk</h1>
        <p style={{ margin: "0 0 22px", color: C.gray, fontSize: 14.5, lineHeight: 1.5 }}>Set up the brand you'll be managing listings for.</p>
        <div style={{ marginTop: 16 }}>
          <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Brand name</label>
          <select value={aBrand} onChange={(e) => setABrand(e.target.value)} style={{ width: "100%", padding: "12px 13px", border: `1.5px solid ${C.line}`, borderRadius: 10, fontSize: 15, fontFamily: FONT, background: C.white, color: C.ink, boxSizing: "border-box" }}>
            <option value="">Select a brand</option>
            {BRANDS.map((b) => <option key={b.name} value={b.name}>{b.name}</option>)}
          </select>
        </div>
        <Field label="Contact person name" value={aName} onChange={(e) => setAName(e.target.value)} placeholder="e.g. Priya Raman" />
        <Field label="Address" value={aAddress} onChange={(e) => setAAddress(e.target.value)} placeholder="Office / warehouse address" />
        <Field label="Phone number" value={aPhone} onChange={(e) => setAPhone(e.target.value)} placeholder="10-digit" maxLength={10} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Country" value={aCountry} onChange={(e) => setACountry(e.target.value)} />
          <Field label="State" value={aState} onChange={(e) => setAState(e.target.value)} placeholder="e.g. Tamil Nadu" />
        </div>
        <div style={{ color: C.red, fontSize: 13, marginTop: 10, minHeight: 14 }}>{aErr}</div>
        <Btn onClick={submitAdminProfile} style={{ width: "100%", marginTop: 18 }}>Continue to ReCircle</Btn>
      </AuthScreen>
    );
  }

  /* ================= SHARED TOP NAV (app screens) ================= */
  const isAdmin = role === "admin";
  function TopNav() {
    return (
      <div style={{ position: "sticky", top: 0, zIndex: 20 }}>
        {/* thin dark strip like the real Cashify header accent */}
        <div style={{ height: 6, background: C.navy }} />
        {/* main white header row */}
        <div style={{ background: C.white, borderBottom: `1px solid ${C.line}` }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", gap: 24, padding: "14px 24px" }}>
            <div onClick={() => setScreen("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", border: `2.5px solid ${C.teal}`, display: "flex", alignItems: "center", justifyContent: "center", color: C.teal, fontWeight: 800, fontSize: 15 }}>
                C
              </div>
              <span style={{ fontWeight: 800, fontSize: 19, color: C.teal, letterSpacing: "0.01em" }}>CASHIFY</span>
            </div>
            <div style={{ flex: 1, maxWidth: 620, display: "flex", alignItems: "center", background: "#F1F2F4", borderRadius: 8, padding: "10px 14px", color: C.gray, fontSize: 14 }}>
              🔍&nbsp; Search for mobiles, accessories &amp; More
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 14, fontWeight: 600, color: C.ink, cursor: "pointer", whiteSpace: "nowrap" }}>
              📍 Gurgaon <span style={{ fontSize: 11, color: C.gray }}>▾</span>
            </div>
            <div
              onClick={() => isAdmin && setScreen("admin-dashboard")}
              style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 14, fontWeight: 700, color: C.ink, cursor: isAdmin ? "pointer" : "default", whiteSpace: "nowrap" }}
            >
              👤 {(profile?.name || "ACCOUNT").toUpperCase()} <span style={{ fontSize: 11, color: C.gray }}>▾</span>
            </div>
          </div>
        </div>
        {/* secondary nav row */}
        <div style={{ background: C.white, borderBottom: `1px solid ${C.line}` }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", gap: 30, padding: "11px 24px", fontSize: 14.5, fontWeight: 700, overflowX: "auto" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }}>All <small style={{ color: C.gray }}>▾</small></span>
            {NAV_ITEMS.map((item) => (
              <span
                key={item}
                onClick={() => { if (item === "Sell Phone") startSell(); }}
                style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer", whiteSpace: "nowrap", color: C.ink }}
              >
                {item} <small style={{ color: C.gray }}>▾</small>
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ================= HOME ================= */
  if (screen === "home") {
    return (
      <div style={{ minHeight: "100vh", background: C.paper, fontFamily: FONT, color: C.ink }}>
        <TopNav />

        {/* Promo banner — mirrors the blue carousel banner on Cashify's homepage */}
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "20px 24px 0" }}>
          <div
            style={{
              position: "relative",
              background: `linear-gradient(115deg, ${C.blue} 0%, #3D6CF0 60%, ${C.blue} 100%)`,
              borderRadius: 14,
              overflow: "hidden",
              minHeight: 280,
              display: "flex",
              alignItems: "center",
              padding: "0 50px",
            }}
          >
            <div style={{ position: "relative", zIndex: 2, maxWidth: 480 }}>
              <h2 style={{ color: "#fff", fontSize: 34, fontWeight: 800, lineHeight: 1.25, margin: "0 0 18px" }}>
                {isAdmin ? "Manage your brand's listings" : <>Get instant cash for<br />your old phone</>}
              </h2>
              {!isAdmin && (
                <div style={{ display: "inline-flex", alignItems: "center", gap: 0, background: "#15191C", borderRadius: 8, overflow: "hidden", marginBottom: 18 }}>
                  <span style={{ color: "#fff", padding: "10px 14px", fontSize: 13, fontWeight: 600 }}>Use code:</span>
                  <span style={{ background: C.amber, color: "#15191C", padding: "10px 16px", fontWeight: 800, fontSize: 14 }}>QUICKCASH</span>
                </div>
              )}
              <div>
                <Btn variant="dark" onClick={isAdmin ? () => setScreen("admin-dashboard") : startSell}>
                  {isAdmin ? "View dashboard" : "Get instant quote"}
                </Btn>
              </div>
            </div>
            {/* decorative phone mock on the right, like the screenshot's phone graphic */}
            <div style={{ position: "absolute", right: 40, top: "50%", transform: "translateY(-50%)", zIndex: 1, opacity: 0.95 }}>
              <div style={{ width: 130, height: 230, borderRadius: 22, background: "#15191C", border: "6px solid #fff", boxShadow: "0 20px 40px rgba(0,0,0,0.25)", position: "relative" }}>
                <div style={{ position: "absolute", top: 14, left: "50%", transform: "translateX(-50%)", width: 36, height: 5, borderRadius: 4, background: "#444" }} />
                <div style={{ position: "absolute", bottom: 18, left: "50%", transform: "translateX(-50%)", color: C.teal, fontWeight: 800, fontSize: 13 }}>CASHIFY</div>
              </div>
            </div>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 20% 90%, rgba(255,255,255,0.12), transparent 50%)" }} />
          </div>
          {/* carousel dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 12 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} style={{ width: i === 2 ? 18 : 7, height: 7, borderRadius: 4, background: i === 2 ? C.ink : C.line }} />
            ))}
          </div>
        </div>

        {/* Our Services — mirrors the icon-tile row */}
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "38px 24px 10px" }}>
          <h3 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 18px" }}>Our Services</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))", gap: 14 }}>
            {SERVICES.map((s) => (
              <div
                key={s.label}
                onClick={() => { if (s.label === "Sell Mobile" && !isAdmin) startSell(); }}
                style={{ background: C.greenPale, borderRadius: 12, padding: "26px 10px", textAlign: "center", cursor: "pointer" }}
                onMouseOver={(e) => (e.currentTarget.style.background = "#D6F2E8")}
                onMouseOut={(e) => (e.currentTarget.style.background = C.greenPale)}
              >
                <div style={{ fontSize: 30, marginBottom: 10 }}>{s.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 12.5 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "30px 24px 24px" }} id="brand-grid">
          <h3 style={{ fontSize: 21, margin: "0 0 4px", fontWeight: 800 }}>Sell by brand</h3>
          <p style={{ color: C.gray, fontSize: 14, margin: "0 0 22px" }}>Tap a brand to get your instant quote.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))", gap: 14 }}>
            {BRANDS.map((b) => (
              <div
                key={b.name}
                onClick={() => { resetSellFlow(); setSellBrand(b); setScreen("sell-model"); }}
                style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 12, padding: "20px 10px", textAlign: "center", cursor: "pointer" }}
                onMouseOver={(e) => (e.currentTarget.style.borderColor = C.green)}
                onMouseOut={(e) => (e.currentTarget.style.borderColor = C.line)}
              >
                <div style={{ fontSize: 24, marginBottom: 6 }}>{b.logo}</div>
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>{b.name}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px 44px" }}>
          <h3 style={{ fontSize: 21, margin: "0 0 4px", fontWeight: 800 }}>How it works</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginTop: 18 }}>
            {[
              ["1", "Pick your phone", "Choose the brand, model & storage"],
              ["2", "Answer condition Qs", "Be honest — it keeps your quote accurate"],
              ["3", "Book a pickup", "Choose a date & time slot that suits you"],
              ["4", "Get paid", "Cash or instant transfer on verification"],
            ].map(([n, h, p]) => (
              <div key={n} style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 14, padding: 20 }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: C.greenPale, color: C.greenDark, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, marginBottom: 12, fontSize: 13 }}>{n}</div>
                <h4 style={{ margin: "0 0 4px", fontSize: 14.5 }}>{h}</h4>
                <p style={{ margin: 0, color: C.gray, fontSize: 13, lineHeight: 1.5 }}>{p}</p>
              </div>
            ))}
          </div>
        </div>

        {!isAdmin && orders.length > 0 && (
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 44px" }}>
            <h3 style={{ fontSize: 21, margin: "0 0 12px", fontWeight: 800 }}>Your pickups</h3>
            {orders.map((o) => (
              <div key={o.id} style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 14, padding: 18, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14.5 }}>{o.brand} {o.model} · {o.storage}</div>
                  <div style={{ color: C.gray, fontSize: 12.5 }}>Order #{o.id} · Pickup {o.pickupDate}, {o.pickupSlot}</div>
                </div>
                <div style={{ fontWeight: 800, color: C.greenDark, fontSize: 16 }}>{fmt(o.price)}</div>
              </div>
            ))}
          </div>
        )}

        <Footer />
      </div>
    );
  }

  /* ================= SELL: PICK MODEL ================= */
  if (screen === "sell-model" && sellBrand) {
    return (
      <div style={{ minHeight: "100vh", background: C.paper, fontFamily: FONT, color: C.ink }}>
        <TopNav />
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "40px 24px" }}>
          <span onClick={() => setScreen("home")} style={{ fontSize: 13, color: C.gray, cursor: "pointer", display: "inline-block", marginBottom: 18 }}>← Back to brands</span>
          <ProgressDots step={0} total={4} />
          <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 4px" }}>{sellBrand.logo} Select your {sellBrand.name} model</h2>
          <p style={{ color: C.gray, fontSize: 14, margin: "0 0 22px" }}>Choose the exact model you want to sell.</p>
          <div style={{ display: "grid", gap: 10 }}>
            {MODELS[sellBrand.name].map((m) => (
              <div
                key={m.name}
                onClick={() => { setSellModel(m); setScreen("sell-storage"); }}
                style={{ background: C.white, border: `1.5px solid ${C.line}`, borderRadius: 12, padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
                onMouseOver={(e) => (e.currentTarget.style.borderColor = C.green)}
                onMouseOut={(e) => (e.currentTarget.style.borderColor = C.line)}
              >
                <span style={{ fontWeight: 700, fontSize: 15 }}>{m.name}</span>
                <span style={{ color: C.gray, fontSize: 13 }}>Up to {fmt(m.base * 1.4)} →</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ================= SELL: PICK STORAGE ================= */
  if (screen === "sell-storage" && sellModel) {
    return (
      <div style={{ minHeight: "100vh", background: C.paper, fontFamily: FONT, color: C.ink }}>
        <TopNav />
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "40px 24px" }}>
          <span onClick={() => setScreen("sell-model")} style={{ fontSize: 13, color: C.gray, cursor: "pointer", display: "inline-block", marginBottom: 18 }}>← Back</span>
          <ProgressDots step={1} total={4} />
          <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 4px" }}>How much storage does it have?</h2>
          <p style={{ color: C.gray, fontSize: 14, margin: "0 0 22px" }}>{sellBrand.name} {sellModel.name}</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {STORAGE_OPTIONS.map((s) => (
              <div
                key={s.label}
                onClick={() => { setSellStorage(s); setQIndex(0); setAnswers({}); setScreen("sell-question"); }}
                style={{ background: C.white, border: `1.5px solid ${C.line}`, borderRadius: 12, padding: "20px", textAlign: "center", cursor: "pointer", fontWeight: 700 }}
                onMouseOver={(e) => (e.currentTarget.style.borderColor = C.green)}
                onMouseOut={(e) => (e.currentTarget.style.borderColor = C.line)}
              >
                {s.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ================= SELL: CONDITION QUESTIONS ================= */
  if (screen === "sell-question" && sellModel && sellStorage) {
    const q = QUESTIONS[qIndex];
    return (
      <div style={{ minHeight: "100vh", background: C.paper, fontFamily: FONT, color: C.ink }}>
        <TopNav />
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "40px 24px" }}>
          <span onClick={() => (qIndex === 0 ? setScreen("sell-storage") : setQIndex(qIndex - 1))} style={{ fontSize: 13, color: C.gray, cursor: "pointer", display: "inline-block", marginBottom: 18 }}>← Back</span>
          <ProgressDots step={2} total={4} />
          <div style={{ fontSize: 12.5, color: C.gray, fontWeight: 700, marginBottom: 6 }}>QUESTION {qIndex + 1} OF {QUESTIONS.length}</div>
          <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 22px" }}>{q.title}</h2>
          <div style={{ display: "grid", gap: 10 }}>
            {q.options.map((opt) => (
              <div
                key={opt.label}
                onClick={() => answerQuestion(opt.deduct)}
                style={{ background: C.white, border: `1.5px solid ${C.line}`, borderRadius: 12, padding: "16px 18px", cursor: "pointer", fontSize: 14.5, fontWeight: 600 }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = C.green; e.currentTarget.style.background = C.greenPale; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = C.line; e.currentTarget.style.background = C.white; }}
              >
                {opt.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ================= SELL: QUOTE ================= */
  if (screen === "sell-quote" && sellModel && sellStorage) {
    return (
      <div style={{ minHeight: "100vh", background: C.paper, fontFamily: FONT, color: C.ink }}>
        <TopNav />
        <div style={{ maxWidth: 560, margin: "0 auto", padding: "50px 24px", textAlign: "center" }}>
          <ProgressDots step={2} total={4} />
          <div style={{ fontSize: 13, color: C.gray, fontWeight: 700, marginBottom: 8 }}>YOUR INSTANT QUOTE</div>
          <div style={{ fontSize: 44, fontWeight: 800, color: C.greenDark, marginBottom: 6 }}>{fmt(estimatedPrice)}</div>
          <p style={{ color: C.gray, fontSize: 14, marginBottom: 28 }}>{sellBrand.name} {sellModel.name} · {sellStorage.label}</p>
          <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 14, padding: 20, textAlign: "left", marginBottom: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Price breakdown</div>
            {QUESTIONS.map((q) => (
              <div key={q.key} style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, color: C.gray, padding: "6px 0", borderBottom: `1px solid ${C.line}` }}>
                <span>{q.title.replace("?", "")}</span>
                <span style={{ color: answers[q.key] > 0 ? C.red : C.greenDark, fontWeight: 700 }}>
                  {answers[q.key] > 0 ? `-${Math.round(answers[q.key] * 100)}%` : "No deduction"}
                </span>
              </div>
            ))}
          </div>
          <Btn onClick={() => setScreen("sell-pickup")} style={{ width: "100%" }}>Book free pickup →</Btn>
          <div style={{ marginTop: 12 }}>
            <span onClick={startSell} style={{ fontSize: 13, color: C.gray, cursor: "pointer" }}>Start over</span>
          </div>
        </div>
      </div>
    );
  }

  /* ================= SELL: PICKUP SCHEDULING ================= */
  if (screen === "sell-pickup") {
    const today = new Date();
    const dateOptions = Array.from({ length: 4 }).map((_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() + i + 1);
      return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
    });
    return (
      <div style={{ minHeight: "100vh", background: C.paper, fontFamily: FONT, color: C.ink }}>
        <TopNav />
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "40px 24px" }}>
          <span onClick={() => setScreen("sell-quote")} style={{ fontSize: 13, color: C.gray, cursor: "pointer", display: "inline-block", marginBottom: 18 }}>← Back</span>
          <ProgressDots step={3} total={4} />
          <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 4px" }}>Book your free pickup</h2>
          <p style={{ color: C.gray, fontSize: 14, margin: "0 0 22px" }}>Pickup will be from: {profile?.address || "your saved address"}</p>

          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10 }}>Choose a date</div>
          <div style={{ display: "flex", gap: 10, marginBottom: 22, flexWrap: "wrap" }}>
            {dateOptions.map((d) => (
              <div
                key={d}
                onClick={() => setPickupDate(d)}
                style={{ padding: "10px 16px", borderRadius: 10, border: `1.5px solid ${pickupDate === d ? C.green : C.line}`, background: pickupDate === d ? C.greenPale : C.white, cursor: "pointer", fontWeight: 700, fontSize: 13.5 }}
              >
                {d}
              </div>
            ))}
          </div>

          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10 }}>Choose a time slot</div>
          <div style={{ display: "grid", gap: 10, marginBottom: 26 }}>
            {TIME_SLOTS.map((s) => (
              <div
                key={s}
                onClick={() => setPickupSlot(s)}
                style={{ padding: "13px 16px", borderRadius: 10, border: `1.5px solid ${pickupSlot === s ? C.green : C.line}`, background: pickupSlot === s ? C.greenPale : C.white, cursor: "pointer", fontWeight: 600, fontSize: 14 }}
              >
                {s}
              </div>
            ))}
          </div>

          <Btn onClick={confirmPickup} disabled={!pickupDate || !pickupSlot} style={{ width: "100%" }}>Confirm pickup</Btn>
        </div>
      </div>
    );
  }

  /* ================= SELL: CONFIRMATION ================= */
  if (screen === "sell-confirm") {
    const order = orders[orders.length - 1];
    return (
      <div style={{ minHeight: "100vh", background: C.paper, fontFamily: FONT, color: C.ink }}>
        <TopNav />
        <div style={{ maxWidth: 520, margin: "0 auto", padding: "60px 24px", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 14 }}>✅</div>
          <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 8px" }}>Pickup booked!</h2>
          <p style={{ color: C.gray, fontSize: 14.5, marginBottom: 26, lineHeight: 1.6 }}>
            Order <b>#{order?.id}</b> is confirmed. Our agent will arrive on <b>{order?.pickupDate}</b> between <b>{order?.pickupSlot}</b> to collect your {order?.brand} {order?.model}.
          </p>
          <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 14, padding: 20, marginBottom: 26, textAlign: "left" }}>
            <Row label="Device" value={`${order?.brand} ${order?.model} · ${order?.storage}`} />
            <Row label="Estimated payout" value={fmt(order?.price || 0)} bold />
            <Row label="Pickup address" value={profile?.address || "—"} />
            <Row label="Contact" value={profile?.mobile || "—"} last />
          </div>
          <Btn onClick={() => setScreen("home")} style={{ width: "100%" }}>Back to home</Btn>
        </div>
      </div>
    );
  }

  /* ================= ADMIN DASHBOARD ================= */
  if (screen === "admin-dashboard") {
    return (
      <div style={{ minHeight: "100vh", background: C.paper, fontFamily: FONT, color: C.ink }}>
        <TopNav />
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 4px" }}>Brand desk — {profile?.brand}</h2>
          <p style={{ color: C.gray, fontSize: 14, margin: "0 0 26px" }}>Manage submissions and sell-orders for your brand.</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 28 }}>
            <Stat label="Total customers" value={customers.length} />
            <Stat label="Total brand admins" value={admins.length} />
            <Stat label="Orders placed" value={orders.length} />
          </div>

          <Panel title="Customers" count={customers.length}>
            <Table
              cols={["Name", "Address", "District", "Pincode", "Mobile"]}
              rows={customers.map((c) => [c.name, c.address, c.district, c.pincode, c.mobile])}
              empty="No customers yet."
            />
          </Panel>

          <Panel title="Brand admins" count={admins.length}>
            <Table
              cols={["Brand", "Contact", "Address", "Phone", "Country", "State"]}
              rows={admins.map((a) => [a.brand, a.name, a.address, a.phone, a.country, a.state])}
              empty="No brand admins yet."
            />
          </Panel>

          <Panel title="Sell orders" count={orders.length}>
            <Table
              cols={["Order ID", "Customer", "Device", "Payout", "Pickup"]}
              rows={orders.map((o) => [o.id, o.customerName, `${o.brand} ${o.model} (${o.storage})`, fmt(o.price), `${o.pickupDate}, ${o.pickupSlot}`])}
              empty="No orders yet."
            />
          </Panel>
        </div>
      </div>
    );
  }

  return null;
}

/* ---------------------------------------------------------------
   MORE HELPERS
--------------------------------------------------------------- */
function Row({ label, value, bold, last }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: last ? "none" : `1px solid ${C.line}`, fontSize: 13.5 }}>
      <span style={{ color: C.gray }}>{label}</span>
      <span style={{ fontWeight: bold ? 800 : 600, color: bold ? C.greenDark : C.ink }}>{value}</span>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 14, padding: 20 }}>
      <div style={{ fontSize: 12, color: C.gray, fontWeight: 700, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.04em" }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 800 }}>{value}</div>
    </div>
  );
}

function Panel({ title, count, children }) {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 14, padding: 22, marginBottom: 22 }}>
      <h4 style={{ margin: "0 0 14px", display: "flex", alignItems: "center", gap: 10 }}>
        {title}
        <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 30, background: C.greenPale, color: C.greenDark, fontWeight: 700, fontSize: 11.5 }}>{count}</span>
      </h4>
      {children}
    </div>
  );
}

function Table({ cols, rows, empty }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5, minWidth: 480 }}>
        <thead>
          <tr>
            {cols.map((h) => (
              <th key={h} style={{ padding: "10px 12px", borderBottom: `1px solid ${C.line}`, textAlign: "left", color: C.gray, fontWeight: 700, textTransform: "uppercase", fontSize: 11 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={cols.length} style={{ color: C.gray, textAlign: "center", padding: 20 }}>{empty}</td></tr>
          ) : (
            rows.map((r, i) => (
              <tr key={i}>
                {r.map((cell, j) => (
                  <td key={j} style={{ padding: "10px 12px", borderBottom: `1px solid ${C.line}` }}>{cell}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ textAlign: "center", padding: 30, color: C.gray, fontSize: 12.5, borderTop: `1px solid ${C.line}`, marginTop: 10 }}>
     
    </footer>
  );
}
