import { useState, useEffect, useRef } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ScatterChart, Scatter, Cell, PieChart, Pie, Legend } from "recharts";

// ── RAW DATA ──────────────────────────────────────────────────────────────────
const CUSTOMERS = [{"customer_id":1000,"customer_name":"Rocky Mountain Bikes","city":"Denver","country":"US","segment":"MID-MARKET","lifetime_revenue":2864204.71,"total_orders":98,"avg_days_from_due":3.6,"pct_late":68.4,"total_paid":2778279},{"customer_id":2000,"customer_name":"Big Apple Bikes","city":"New York City","country":"US","segment":"MID-MARKET","lifetime_revenue":2618940.74,"total_orders":110,"avg_days_from_due":3.7,"pct_late":66.4,"total_paid":2540372},{"customer_id":3000,"customer_name":"Philly Bikes","city":"Philadelphia","country":"US","segment":"MID-MARKET","lifetime_revenue":2514893.89,"total_orders":90,"avg_days_from_due":3.0,"pct_late":67.8,"total_paid":2439447},{"customer_id":4000,"customer_name":"Peachtree Bikes","city":"Atlanta","country":"US","segment":"MID-MARKET","lifetime_revenue":2183079.9,"total_orders":90,"avg_days_from_due":3.7,"pct_late":66.7,"total_paid":2117587},{"customer_id":5000,"customer_name":"Beantown Bikes","city":"Boston","country":"US","segment":"MID-MARKET","lifetime_revenue":4068594.72,"total_orders":173,"avg_days_from_due":3.6,"pct_late":68.2,"total_paid":3865165},{"customer_id":6000,"customer_name":"Windy City Bikes","city":"Chicago","country":"US","segment":"MID-MARKET","lifetime_revenue":1937295.57,"total_orders":91,"avg_days_from_due":4.1,"pct_late":75.8,"total_paid":1879177},{"customer_id":7000,"customer_name":"Furniture City Bikes","city":"Grand Rapids","country":"US","segment":"SMB","lifetime_revenue":804865.81,"total_orders":39,"avg_days_from_due":10.7,"pct_late":87.2,"total_paid":804866},{"customer_id":8000,"customer_name":"Motown Bikes","city":"Detroit","country":"US","segment":"MID-MARKET","lifetime_revenue":2776177.83,"total_orders":96,"avg_days_from_due":3.4,"pct_late":68.8,"total_paid":2692892},{"customer_id":9000,"customer_name":"SoCal Bikes","city":"Irvine","country":"US","segment":"MID-MARKET","lifetime_revenue":2282181.38,"total_orders":87,"avg_days_from_due":3.6,"pct_late":65.5,"total_paid":2213716},{"customer_id":11000,"customer_name":"DC Bikes","city":"Washington DC","country":"US","segment":"MID-MARKET","lifetime_revenue":1604025.95,"total_orders":72,"avg_days_from_due":3.3,"pct_late":68.1,"total_paid":1555905},{"customer_id":12000,"customer_name":"Northwest Bikes","city":"Seattle","country":"US","segment":"MID-MARKET","lifetime_revenue":2279314.35,"total_orders":95,"avg_days_from_due":3.3,"pct_late":68.4,"total_paid":2210935},{"customer_id":13000,"customer_name":"Airport Bikes","city":"Frankfurt","country":"DE","segment":"MID-MARKET","lifetime_revenue":1917788.6,"total_orders":73,"avg_days_from_due":3.1,"pct_late":68.5,"total_paid":1860255},{"customer_id":14000,"customer_name":"Alster Cycling","city":"Hamburg","country":"DE","segment":"MID-MARKET","lifetime_revenue":2724198.66,"total_orders":101,"avg_days_from_due":4.5,"pct_late":69.3,"total_paid":2642473},{"customer_id":15000,"customer_name":"Bavaria Bikes","city":"München","country":"DE","segment":"ENTERPRISE","lifetime_revenue":5483356.13,"total_orders":178,"avg_days_from_due":-0.5,"pct_late":26.4,"total_paid":5209188},{"customer_id":16000,"customer_name":"Capital Bikes","city":"Berlin","country":"DE","segment":"MID-MARKET","lifetime_revenue":4114288.73,"total_orders":133,"avg_days_from_due":3.2,"pct_late":69.2,"total_paid":3990860},{"customer_id":17000,"customer_name":"Cruiser Bikes","city":"Hannover","country":"DE","segment":"MID-MARKET","lifetime_revenue":2899798.45,"total_orders":92,"avg_days_from_due":4.1,"pct_late":76.1,"total_paid":2812805},{"customer_id":18000,"customer_name":"Drahtesel","city":"Leipzig","country":"DE","segment":"MID-MARKET","lifetime_revenue":1994780.81,"total_orders":67,"avg_days_from_due":3.2,"pct_late":73.1,"total_paid":1994781},{"customer_id":19000,"customer_name":"Fahrpott","city":"Bochum","country":"DE","segment":"MID-MARKET","lifetime_revenue":2247212.83,"total_orders":90,"avg_days_from_due":4.0,"pct_late":70.0,"total_paid":2247213},{"customer_id":20000,"customer_name":"Neckarrad","city":"Heidelberg","country":"DE","segment":"MID-MARKET","lifetime_revenue":3604472.5,"total_orders":100,"avg_days_from_due":2.8,"pct_late":68.0,"total_paid":3496338},{"customer_id":21000,"customer_name":"Ostseerad","city":"Anklam","country":"DE","segment":"MID-MARKET","lifetime_revenue":1565878.03,"total_orders":53,"avg_days_from_due":3.3,"pct_late":77.4,"total_paid":1565878},{"customer_id":22000,"customer_name":"Rädlelland","city":"Stuttgart","country":"DE","segment":"MID-MARKET","lifetime_revenue":3418331.89,"total_orders":137,"avg_days_from_due":3.2,"pct_late":67.2,"total_paid":3315782},{"customer_id":23000,"customer_name":"Red Light Bikes","city":"Hamburg","country":"DE","segment":"MID-MARKET","lifetime_revenue":1851072.56,"total_orders":95,"avg_days_from_due":3.1,"pct_late":66.3,"total_paid":1795540},{"customer_id":24000,"customer_name":"Velodrom","city":"Magdeburg","country":"DE","segment":"MID-MARKET","lifetime_revenue":1862008.06,"total_orders":77,"avg_days_from_due":3.1,"pct_late":63.6,"total_paid":1862008}];

const MONTHLY = [{"month":1,"revenue":2183298,"profit":930441,"orders":193},{"month":2,"revenue":3611420,"profit":1562446,"orders":293},{"month":3,"revenue":3217843,"profit":1383562,"orders":254},{"month":4,"revenue":8008017,"profit":3621497,"orders":676},{"month":5,"revenue":9269366,"profit":4166447,"orders":754},{"month":6,"revenue":12070957,"profit":5421334,"orders":1002},{"month":7,"revenue":5234239,"profit":2335917,"orders":452},{"month":8,"revenue":5362476,"profit":2390756,"orders":452},{"month":9,"revenue":4741638,"profit":2068130,"orders":358},{"month":10,"revenue":2977355,"profit":1292693,"orders":280},{"month":11,"revenue":1338051,"profit":593967,"orders":138},{"month":12,"revenue":1602101,"profit":707198,"orders":148}];

const PRODUCTS = [{"product_id":"BOTL1000","product_name":"Water Bottle","category":"Accessoire","total_revenue":14710,"total_profit":8130,"units":562,"avg_discount":3.6,"margin":55.3},{"product_id":"CAGE1000","product_name":"Water Bottle Cage","category":"Accessoire","total_revenue":47081,"total_profit":26060,"units":1998,"avg_discount":3.3,"margin":55.4},{"product_id":"CITY1000","product_name":"City Max","category":"Trend Bike","total_revenue":186110,"total_profit":74578,"units":95,"avg_discount":261.8,"margin":40.1},{"product_id":"DXRD1000","product_name":"Road Bike Alu Shimano","category":"Roadbike","total_revenue":4721273,"total_profit":2141975,"units":2115,"avg_discount":324.2,"margin":45.4},{"product_id":"DXRD2000","product_name":"Road Bike Alu SRAM","category":"Roadbike","total_revenue":1685990,"total_profit":761217,"units":780,"avg_discount":326.7,"margin":45.1},{"product_id":"DXTR1000","product_name":"Deluxe Touring Bike-Black","category":"Touring Bike","total_revenue":4218178,"total_profit":1784499,"units":1074,"avg_discount":953.8,"margin":42.3},{"product_id":"DXTR2000","product_name":"Deluxe Touring Bike-Silver","category":"Touring Bike","total_revenue":7391538,"total_profit":3123392,"units":1894,"avg_discount":853.2,"margin":42.3},{"product_id":"ELBK1000","product_name":"E-Bike Tailwind","category":"E Bike","total_revenue":3410187,"total_profit":1326700,"units":648,"avg_discount":717.5,"margin":38.9},{"product_id":"EPAD1000","product_name":"Elbow Pads","category":"Accessoire","total_revenue":31614,"total_profit":17240,"units":325,"avg_discount":15.6,"margin":54.5},{"product_id":"FAID1000","product_name":"First Aid Kit","category":"Accessoire","total_revenue":72086,"total_profit":39796,"units":1378,"avg_discount":8.6,"margin":55.2},{"product_id":"FXGR1000","product_name":"Edel Fixie","category":"Trend Bike","total_revenue":73621,"total_profit":29901,"units":47,"avg_discount":150.5,"margin":40.6},{"product_id":"KPAD1000","product_name":"Knee Pads","category":"Accessoire","total_revenue":22593,"total_profit":12478,"units":230,"avg_discount":14.2,"margin":55.2},{"product_id":"OHMT1000","product_name":"Off Road Helmet","category":"Accessoire","total_revenue":48265,"total_profit":27112,"units":724,"avg_discount":8.3,"margin":56.2},{"product_id":"ORHT1000","product_name":"Off Road Bike Hard Tail Shimano","category":"Offroad Bike","total_revenue":3041308,"total_profit":1440303,"units":1440,"avg_discount":290.5,"margin":47.4},{"product_id":"ORHT2000","product_name":"Off Road Bike Hard Tail SRAM","category":"Offroad Bike","total_revenue":4235777,"total_profit":2002300,"units":1889,"avg_discount":316.6,"margin":47.3},{"product_id":"ORMN1000","product_name":"Men's Off Road Bike Fully","category":"Offroad Bike","total_revenue":5119496,"total_profit":2401832,"units":1624,"avg_discount":574.1,"margin":46.9},{"product_id":"ORWN1000","product_name":"Women's Off Road Bike Fully","category":"Offroad Bike","total_revenue":2479613,"total_profit":1181646,"units":745,"avg_discount":556.4,"margin":47.7},{"product_id":"PRRD1000","product_name":"Road Bike Carbon Shimano","category":"Roadbike","total_revenue":7195086,"total_profit":3280678,"units":1365,"avg_discount":753.0,"margin":45.6},{"product_id":"PRRD2000","product_name":"Road Bike Carbon SRAM","category":"Roadbike","total_revenue":1788668,"total_profit":808357,"units":326,"avg_discount":725.1,"margin":45.2},{"product_id":"PRRD3000","product_name":"Road Bike Carbon Campagnolo","category":"Roadbike","total_revenue":1953627,"total_profit":873837,"units":334,"avg_discount":828.9,"margin":44.7},{"product_id":"PRTR1000","product_name":"Professional Touring Bike-Black","category":"Touring Bike","total_revenue":4096057,"total_profit":1762116,"units":974,"avg_discount":880.3,"margin":43.0},{"product_id":"PRTR2000","product_name":"Professional Touring Bike-Silver","category":"Touring Bike","total_revenue":7571346,"total_profit":3232627,"units":1805,"avg_discount":891.9,"margin":42.7},{"product_id":"PUMP1000","product_name":"Air Pump","category":"Accessoire","total_revenue":115846,"total_profit":64185,"units":3150,"avg_discount":5.4,"margin":55.4},{"product_id":"RHMT1000","product_name":"Road Helmet","category":"Accessoire","total_revenue":37369,"total_profit":20702,"units":567,"avg_discount":9.6,"margin":55.4},{"product_id":"RKIT1000","product_name":"Repair Kit","category":"Accessoire","total_revenue":29519,"total_profit":16176,"units":708,"avg_discount":6.4,"margin":54.8},{"product_id":"SHRT1000","product_name":"T-shirt","category":"Accessoire","total_revenue":29804,"total_profit":16549,"units":754,"avg_discount":6.2,"margin":55.5}];

const PAY_DIST = [{"days":-5,"count":3},{"days":-4,"count":6},{"days":-3,"count":74},{"days":-2,"count":265},{"days":-1,"count":250},{"days":0,"count":166},{"days":1,"count":173},{"days":2,"count":263},{"days":3,"count":195},{"days":4,"count":193},{"days":5,"count":65},{"days":6,"count":71},{"days":7,"count":52},{"days":8,"count":54},{"days":9,"count":72},{"days":10,"count":61},{"days":11,"count":69},{"days":12,"count":58},{"days":13,"count":68},{"days":14,"count":61},{"days":15,"count":2},{"days":16,"count":2},{"days":17,"count":4},{"days":18,"count":1},{"days":19,"count":1},{"days":20,"count":2},{"days":21,"count":2},{"days":22,"count":1},{"days":23,"count":2},{"days":24,"count":1}];

const MONTH_NAMES = ["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const CATEGORY_COLORS = {"Accessoire":"#4ade80","Roadbike":"#60a5fa","Touring Bike":"#f59e0b","Offroad Bike":"#f87171","E Bike":"#a78bfa","Trend Bike":"#fb923c"};

const fmt = (n) => n >= 1e6 ? `$${(n/1e6).toFixed(1)}M` : n >= 1e3 ? `$${(n/1e3).toFixed(0)}K` : `$${n}`;

// ── RISK SCORE helper ─────────────────────────────────────────────────────────
function riskScore(c) {
  const latePct = c.pct_late / 100;
  const daysNorm = Math.min(c.avg_days_from_due, 15) / 15;
  return Math.round((latePct * 0.6 + daysNorm * 0.4) * 100);
}
function riskLabel(s) {
  if (s < 40) return { label: "LOW", color: "#4ade80" };
  if (s < 65) return { label: "MEDIUM", color: "#f59e0b" };
  return { label: "HIGH", color: "#f87171" };
}

// ── AI CHAT ───────────────────────────────────────────────────────────────────
async function askClaude(question, context) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: `You are a sharp financial analyst for TechFlow Industries, a B2B bike manufacturer with $60M revenue. 
You have access to 2019 data: 23 customers, 26 products, 5000 transactions. 
Answer in 3–5 punchy bullet points. Be specific — use numbers from the context provided. No fluff.`,
      messages: [{ role: "user", content: `Context:\n${context}\n\nQuestion: ${question}` }]
    })
  });
  const d = await res.json();
  return d.content?.map(b => b.text || "").join("") || "No response.";
}

// ── COMPONENTS ────────────────────────────────────────────────────────────────
const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl bg-gray-900 border border-gray-800 p-5 ${className}`}>{children}</div>
);

const StatPill = ({ label, value, sub, color = "#60a5fa" }) => (
  <div className="flex flex-col gap-1">
    <span className="text-xs font-mono uppercase tracking-widest text-gray-500">{label}</span>
    <span className="text-2xl font-bold" style={{ color }}>{value}</span>
    {sub && <span className="text-xs text-gray-500">{sub}</span>}
  </div>
);

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("overview");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: "ai", text: "👋 Ask me anything about TechFlow's 2019 data — customers, products, revenue, payment risk, anything." }
  ]);
  const [aiLoading, setAiLoading] = useState(false);
  const [catFilter, setCatFilter] = useState("All");
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [chatHistory]);

  const sendChat = async () => {
    if (!chatInput.trim() || aiLoading) return;
    const q = chatInput.trim();
    setChatInput("");
    setChatHistory(h => [...h, { role: "user", text: q }]);
    setAiLoading(true);
    const ctx = `
Revenue by month: ${MONTHLY.map(m => `${MONTH_NAMES[m.month]}: $${(m.revenue/1e6).toFixed(1)}M`).join(", ")}
Top customers by revenue: ${CUSTOMERS.sort((a,b)=>b.lifetime_revenue-a.lifetime_revenue).slice(0,5).map(c=>`${c.customer_name} $${(c.lifetime_revenue/1e6).toFixed(1)}M`).join(", ")}
Payment behavior: 27% early, 7% on-time, 66% late. Avg days late: 3.3
Highest risk customer: Furniture City Bikes (SMB, 87.2% late, avg 10.7 days)
Top product by revenue: Professional Touring Bike-Silver $7.6M
Best margin category: Accessories ~55%
E-Bike margin: 38.9% (lowest)
Total: $59.6M revenue, $26.5M profit (44.4% margin)
    `.trim();
    try {
      const reply = await askClaude(q, ctx);
      setChatHistory(h => [...h, { role: "ai", text: reply }]);
    } catch {
      setChatHistory(h => [...h, { role: "ai", text: "⚠️ API error — check your connection." }]);
    }
    setAiLoading(false);
  };

  const categories = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  const filteredProducts = catFilter === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === catFilter);

  const totalRevenue = MONTHLY.reduce((s, m) => s + m.revenue, 0);
  const totalProfit = MONTHLY.reduce((s, m) => s + m.profit, 0);
  const lateCount = CUSTOMERS.filter(c => c.pct_late > 70).length;

  const catSummary = Object.entries(
    PRODUCTS.reduce((acc, p) => {
      if (!acc[p.category]) acc[p.category] = { revenue: 0, profit: 0 };
      acc[p.category].revenue += p.total_revenue;
      acc[p.category].profit += p.total_profit;
      return acc;
    }, {})
  ).map(([cat, v]) => ({ cat, revenue: v.revenue, profit: v.profit, margin: Math.round(v.profit / v.revenue * 100) }));

  const TABS = ["overview", "customers", "products", "payments", "ai chat"];

  return (
    <div style={{ fontFamily: "'DM Mono', 'Courier New', monospace", background: "#0a0a0f", minHeight: "100vh", color: "#e2e8f0" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)", borderBottom: "1px solid #1e293b", padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: "0.25em", color: "#6366f1", textTransform: "uppercase", marginBottom: 4 }}>TechFlow Industries · 2019</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#fff", letterSpacing: "-0.5px" }}>Analytics Dashboard</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "6px 14px", borderRadius: 8, fontSize: 11, fontFamily: "inherit",
              textTransform: "uppercase", letterSpacing: "0.1em", cursor: "pointer", border: "none",
              background: tab === t ? "#6366f1" : "#1e293b",
              color: tab === t ? "#fff" : "#94a3b8",
              fontWeight: tab === t ? 700 : 400,
              transition: "all 0.15s"
            }}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "28px 32px", maxWidth: 1400, margin: "0 auto" }}>

        {/* ── OVERVIEW ── */}
        {tab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* KPI row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
              {[
                { label: "Total Revenue", value: fmt(totalRevenue), sub: "FY 2019", color: "#60a5fa" },
                { label: "Total Profit", value: fmt(totalProfit), sub: `${(totalProfit/totalRevenue*100).toFixed(1)}% margin`, color: "#4ade80" },
                { label: "Customers", value: "23", sub: "US + Germany", color: "#f59e0b" },
                { label: "Late Payers", value: `${lateCount}`, sub: "customers >70% late", color: "#f87171" },
              ].map(s => (
                <div key={s.label} style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: "20px 24px" }}>
                  <StatPill {...s} />
                </div>
              ))}
            </div>

            {/* Revenue + Profit chart */}
            <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 24 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "#6366f1", textTransform: "uppercase", marginBottom: 16 }}>Monthly Revenue vs Profit</div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={MONTHLY} barGap={4}>
                  <XAxis dataKey="month" tickFormatter={m => MONTH_NAMES[m]} tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={v => `$${(v/1e6).toFixed(0)}M`} tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} width={50} />
                  <Tooltip formatter={(v, n) => [fmt(v), n]} labelFormatter={m => MONTH_NAMES[m]} contentStyle={{ background: "#1e293b", border: "none", borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} name="Revenue" />
                  <Bar dataKey="profit" fill="#4ade80" radius={[4, 4, 0, 0]} name="Profit" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Category breakdown */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 24 }}>
                <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "#6366f1", textTransform: "uppercase", marginBottom: 16 }}>Revenue by Category</div>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={catSummary} dataKey="revenue" nameKey="cat" cx="50%" cy="50%" outerRadius={80} label={({ cat, percent }) => `${cat} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={10}>
                      {catSummary.map((c, i) => <Cell key={c.cat} fill={CATEGORY_COLORS[c.cat] || "#94a3b8"} />)}
                    </Pie>
                    <Tooltip formatter={v => fmt(v)} contentStyle={{ background: "#1e293b", border: "none", borderRadius: 8, fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 24 }}>
                <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "#6366f1", textTransform: "uppercase", marginBottom: 16 }}>Margin by Category</div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={catSummary} layout="vertical">
                    <XAxis type="number" domain={[0, 60]} tick={{ fill: "#64748b", fontSize: 11 }} tickFormatter={v => `${v}%`} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="cat" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
                    <Tooltip formatter={v => `${v}%`} contentStyle={{ background: "#1e293b", border: "none", borderRadius: 8, fontSize: 12 }} />
                    <Bar dataKey="margin" radius={[0, 4, 4, 0]}>
                      {catSummary.map(c => <Cell key={c.cat} fill={CATEGORY_COLORS[c.cat] || "#94a3b8"} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ── CUSTOMERS ── */}
        {tab === "customers" && (
          <div style={{ display: "flex", gap: 20 }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "#6366f1", textTransform: "uppercase", marginBottom: 4 }}>Click a customer to inspect</div>
              {CUSTOMERS.sort((a, b) => b.lifetime_revenue - a.lifetime_revenue).map(c => {
                const score = riskScore(c);
                const { label, color } = riskLabel(score);
                const isSelected = selectedCustomer?.customer_id === c.customer_id;
                return (
                  <div key={c.customer_id} onClick={() => setSelectedCustomer(isSelected ? null : c)} style={{
                    background: isSelected ? "#1e1b4b" : "#0f172a",
                    border: `1px solid ${isSelected ? "#6366f1" : "#1e293b"}`,
                    borderRadius: 12, padding: "14px 18px", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    transition: "all 0.15s"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: "#1e293b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>
                        {c.country === "DE" ? "🇩🇪" : "🇺🇸"}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{c.customer_name}</div>
                        <div style={{ fontSize: 11, color: "#64748b" }}>{c.city} · {c.segment}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#60a5fa" }}>{fmt(c.lifetime_revenue)}</div>
                        <div style={{ fontSize: 11, color: "#64748b" }}>{c.total_orders} orders</div>
                      </div>
                      <div style={{ textAlign: "center", minWidth: 64 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color, background: `${color}20`, borderRadius: 6, padding: "3px 8px" }}>{label}</div>
                        <div style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}>risk {score}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {selectedCustomer && (() => {
              const c = selectedCustomer;
              const score = riskScore(c);
              const { label, color } = riskLabel(score);
              return (
                <div style={{ width: 300, background: "#0f172a", border: "1px solid #6366f1", borderRadius: 16, padding: 24, alignSelf: "flex-start", position: "sticky", top: 24 }}>
                  <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{c.customer_name}</div>
                  <div style={{ fontSize: 11, color: "#6366f1", marginBottom: 20 }}>{c.city}, {c.country} · {c.segment}</div>
                  {[
                    ["Lifetime Revenue", fmt(c.lifetime_revenue)],
                    ["Total Paid", fmt(c.total_paid)],
                    ["Total Orders", c.total_orders],
                    ["% Late Payments", `${c.pct_late}%`],
                    ["Avg Days from Due", `${c.avg_days_from_due > 0 ? "+" : ""}${c.avg_days_from_due} days`],
                    ["Risk Score", `${score}/100`],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #1e293b", fontSize: 13 }}>
                      <span style={{ color: "#64748b" }}>{k}</span>
                      <span style={{ fontWeight: 600 }}>{v}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: 16, padding: "12px 16px", borderRadius: 10, background: `${color}15`, border: `1px solid ${color}40`, textAlign: "center" }}>
                    <div style={{ fontSize: 11, color, textTransform: "uppercase", letterSpacing: "0.1em" }}>Payment Risk</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color, marginTop: 4 }}>{label}</div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ── PRODUCTS ── */}
        {tab === "products" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setCatFilter(cat)} style={{
                  padding: "6px 14px", borderRadius: 20, fontSize: 11, fontFamily: "inherit",
                  cursor: "pointer", border: "none", textTransform: "uppercase", letterSpacing: "0.1em",
                  background: catFilter === cat ? (CATEGORY_COLORS[cat] || "#6366f1") : "#1e293b",
                  color: catFilter === cat ? "#000" : "#94a3b8",
                  fontWeight: catFilter === cat ? 700 : 400,
                }}>{cat}</button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
              {filteredProducts.sort((a, b) => b.total_revenue - a.total_revenue).map(p => (
                <div key={p.product_id} style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, padding: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{p.product_name}</div>
                      <div style={{ fontSize: 10, color: CATEGORY_COLORS[p.category] || "#94a3b8", marginTop: 3, textTransform: "uppercase", letterSpacing: "0.1em" }}>{p.category}</div>
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#4ade80", background: "#4ade8020", borderRadius: 6, padding: "3px 8px" }}>{p.margin}%</div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    {[["Revenue", fmt(p.total_revenue)], ["Profit", fmt(p.total_profit)], ["Units", p.units.toLocaleString()], ["Avg Discount", fmt(p.avg_discount)]].map(([k, v]) => (
                      <div key={k}>
                        <div style={{ fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em" }}>{k}</div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 12, height: 5, borderRadius: 3, background: "#1e293b", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${p.margin}%`, background: CATEGORY_COLORS[p.category] || "#6366f1", borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── PAYMENTS ── */}
        {tab === "payments" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
              {[
                { label: "Pay Early", value: "27%", sub: "598 invoices", color: "#4ade80" },
                { label: "Pay On-Time", value: "7%", sub: "166 invoices", color: "#60a5fa" },
                { label: "Pay Late", value: "66%", sub: "1473 invoices", color: "#f87171" },
              ].map(s => (
                <div key={s.label} style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: "20px 24px" }}>
                  <StatPill {...s} />
                </div>
              ))}
            </div>

            <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 24 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "#6366f1", textTransform: "uppercase", marginBottom: 16 }}>Payment Distribution — Days from Due Date</div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={PAY_DIST}>
                  <XAxis dataKey="days" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} label={{ value: "Days (negative = early, positive = late)", position: "insideBottom", offset: -5, fill: "#475569", fontSize: 11 }} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#1e293b", border: "none", borderRadius: 8, fontSize: 12 }} labelFormatter={d => `${d > 0 ? "+" : ""}${d} days`} />
                  <Bar dataKey="count" radius={[3, 3, 0, 0]} name="Invoices">
                    {PAY_DIST.map(d => <Cell key={d.days} fill={d.days < 0 ? "#4ade80" : d.days === 0 ? "#60a5fa" : "#f87171"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 24 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "#6366f1", textTransform: "uppercase", marginBottom: 16 }}>Customer Risk Scores</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
                {CUSTOMERS.sort((a, b) => riskScore(b) - riskScore(a)).map(c => {
                  const score = riskScore(c);
                  const { label, color } = riskLabel(score);
                  return (
                    <div key={c.customer_id} style={{ background: "#0a0a0f", border: `1px solid ${color}30`, borderRadius: 10, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600 }}>{c.customer_name}</div>
                        <div style={{ fontSize: 10, color: "#475569" }}>{c.avg_days_from_due > 0 ? "+" : ""}{c.avg_days_from_due}d avg · {c.pct_late}% late</div>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: 18, fontWeight: 800, color }}>{score}</div>
                        <div style={{ fontSize: 9, color, textTransform: "uppercase" }}>{label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── AI CHAT ── */}
        {tab === "ai chat" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 0, maxWidth: 800, margin: "0 auto" }}>
            <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "#6366f1", textTransform: "uppercase", marginBottom: 16 }}>Ask the AI Analyst</div>
            <div ref={chatRef} style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 20, height: 460, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
              {chatHistory.map((msg, i) => (
                <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{
                    maxWidth: "80%", padding: "12px 16px", borderRadius: 12, fontSize: 13, lineHeight: 1.6,
                    background: msg.role === "user" ? "#6366f1" : "#1e293b",
                    color: msg.role === "user" ? "#fff" : "#e2e8f0",
                    whiteSpace: "pre-wrap"
                  }}>{msg.text}</div>
                </div>
              ))}
              {aiLoading && (
                <div style={{ display: "flex" }}>
                  <div style={{ padding: "12px 16px", borderRadius: 12, background: "#1e293b", fontSize: 13, color: "#6366f1" }}>⏳ Analyzing…</div>
                </div>
              )}
            </div>

            {/* Quick prompts */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              {["Who is the highest risk customer?", "What's our most profitable product?", "Why is June so strong?", "How can we improve margins?"].map(q => (
                <button key={q} onClick={() => { setChatInput(q); }} style={{
                  padding: "6px 12px", borderRadius: 20, fontSize: 11, fontFamily: "inherit",
                  cursor: "pointer", border: "1px solid #1e293b", background: "#0f172a", color: "#94a3b8"
                }}>{q}</button>
              ))}
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendChat()}
                placeholder="Ask anything about the data…"
                style={{ flex: 1, background: "#0f172a", border: "1px solid #1e293b", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "#e2e8f0", fontFamily: "inherit", outline: "none" }} />
              <button onClick={sendChat} disabled={aiLoading} style={{
                padding: "12px 20px", borderRadius: 10, background: "#6366f1", color: "#fff",
                border: "none", fontSize: 13, fontFamily: "inherit", fontWeight: 700, cursor: "pointer"
              }}>Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
