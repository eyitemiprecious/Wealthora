
import { useState, useEffect } from "react";
import {
  Home,
  PiggyBank,
  TrendingUp,
  Gift,
  User,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Target,
  BookOpen,
  Sparkles,
  Wallet,
  ChevronRight,
  Menu,
  X
} from "lucide-react";

const initialGoals = [
  { name: "New Laptop", saved: 45000, target: 150000 },
  { name: "Emergency Fund", saved: 20000, target: 100000 },
  { name: "Business Fund", saved: 12000, target: 80000 }
];

function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [goals, setGoals] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wealthora-goals")) || initialGoals;
    } catch {
      return initialGoals;
    }
  });
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    localStorage.setItem("wealthora-goals", JSON.stringify(goals));
  }, [goals]);

  const totalSaved = goals.reduce((sum, goal) => sum + goal.saved, 0);

  const addGoal = () => {
    const name = prompt("What are you saving for?");
    if (!name) return;

    const target = Number(prompt("Enter your savings target in naira:"));
    if (!target || target <= 0) return;

    setGoals([...goals, { name, saved: 0, target }]);
  };

  const navigation = [
    { name: "Home", icon: Home },
    { name: "Save", icon: PiggyBank },
    { name: "Grow", icon: TrendingUp },
    { name: "Rewards", icon: Gift },
    { name: "Profile", icon: User }
  ];

  return (
    <div className="app">
      <aside className={`sidebar ${showMenu ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Wallet size={22} /></div>
          <span>wealthora</span>
          <button className="close-menu" onClick={() => setShowMenu(false)}>
            <X size={20} />
          </button>
        </div>

        <p className="nav-label">MENU</p>

        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={`nav-item ${activeTab === item.name ? "active" : ""}`}
              onClick={() => {
                setActiveTab(item.name);
                setShowMenu(false);
              }}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}

        <div className="sidebar-bottom">
          <div className="premium-card">
            <Sparkles size={22} />
            <h3>Wealthora Plus</h3>
            <p>Explore more tools for your financial journey.</p>
            <button onClick={() => setActiveTab("Premium")}>
              Explore Plus <ArrowUpRight size={15} />
            </button>
          </div>
          <p className="sidebar-footer">© 2027 Wealthora</p>
        </div>
      </aside>

      {showMenu && (
        <div className="overlay" onClick={() => setShowMenu(false)} />
      )}

      <main className="main-content">
        <header className="topbar">
          <button className="menu-button" onClick={() => setShowMenu(true)}>
            <Menu size={23} />
          </button>

          <div>
            <p className="welcome-small">YOUR FINANCIAL SPACE</p>
            <h2>{activeTab === "Home" ? "Welcome to Wealthora" : activeTab}</h2>
          </div>

          <button className="notification-button" aria-label="Notifications">
            <Bell size={20} />
            <span />
          </button>
        </header>

        {activeTab === "Home" && (
          <>
            <section className="hero">
              <div>
                <p className="hero-label">YOUR SAVINGS OVERVIEW</p>
                <h1>Build your wealth,<br />one step at a time.</h1>
                <p className="hero-text">
                  Small steps today can help create a stronger financial future.
                </p>
                <button className="hero-button" onClick={() => setActiveTab("Save")}>
                  View savings <ArrowUpRight size={17} />
                </button>
              </div>
              <div className="hero-decoration">
                <PiggyBank size={100} strokeWidth={1.2} />
                <Sparkles size={25} />
              </div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>Total saved</span>
                  <PiggyBank size={20} />
                </div>
                <h2>₦{totalSaved.toLocaleString("en-NG")}</h2>
                <p>Your demo savings balance</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Active goals</span>
                  <Target size={20} />
                </div>
                <h2>{goals.length}</h2>
                <p>Your savings targets</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Reward points</span>
                  <Gift size={20} />
                </div>
                <h2>250</h2>
                <p>Demo points earned</p>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel">
                <div className="section-heading">
                  <div>
                    <h3>Savings goals</h3>
                    <p>Keep moving towards your goals.</p>
                  </div>
                  <button className="text-button" onClick={() => setActiveTab("Save")}>
                    View all <ChevronRight size={16} />
                  </button>
                </div>

                {goals.slice(0, 3).map((goal, index) => {
                  const progress = Math.min((goal.saved / goal.target) * 100, 100);
                  return (
                    <div className="goal-item" key={index}>
                      <div className="goal-info">
                        <div>
                          <strong>{goal.name}</strong>
                          <p>₦{goal.saved.toLocaleString("en-NG")} of ₦{goal.target.toLocaleString("en-NG")}</p>
                        </div>
                        <strong>{Math.round(progress)}%</strong>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${progress}%` }} />
                      </div>
                    </div>
                  );
                })}

                <button className="add-goal-button" onClick={addGoal}>
                  <Plus size={17} /> Add a savings goal
                </button>
              </div>

              <div className="panel learning-panel">
                <div className="section-heading">
                  <div>
                    <h3>Learn & grow</h3>
                    <p>Build your financial knowledge.</p>
                  </div>
                  <BookOpen size={21} />
                </div>

                <div className="learning-card">
                  <span className="learning-tag">MONEY BASICS</span>
                  <h4>Understanding budgeting</h4>
                  <p>Learn how to plan your money and make thoughtful spending decisions.</p>
                  <button onClick={() => setActiveTab("Grow")}>
                    Start learning <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </section>

            <div className="notice">
              <Sparkles size={18} />
              <span>This is a demonstration app. No real money is stored or transferred.</span>
            </div>
          </>
        )}

        {activeTab === "Save" && (
          <section className="page-section">
            <div className="section-heading">
              <div>
                <h3>Your savings goals</h3>
                <p>Organise your goals and track demo progress.</p>
              </div>
              <button className="primary-button" onClick={addGoal}>
                <Plus size={17} /> New goal
              </button>
            </div>

            <div className="goal-list">
              {goals.map((goal, index) => {
                const progress = Math.min((goal.saved / goal.target) * 100, 100);
                return (
                  <div className="panel" key={index}>
                    <div className="goal-info">
                      <div>
                        <h3>{goal.name}</h3>
                        <p>₦{goal.saved.toLocaleString("en-NG")} / ₦{goal.target.toLocaleString("en-NG")}</p>
                      </div>
                      <strong>{Math.round(progress)}%</strong>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="notice">These are demo figures only, not actual savings accounts.</p>
          </section>
        )}

        {activeTab === "Grow" && (
          <section className="page-section">
            <h3>Grow your knowledge</h3>
            <p className="page-description">Explore simple financial lessons and educational tools.</p>
            <div className="learning-grid">
              {[
                ["Budgeting basics", "Learn how to plan spending and organise a budget.", "BUDGETING"],
                ["Saving consistently", "Discover ways to build a regular saving habit.", "SAVINGS"],
                ["Understanding investing", "Learn basic investment concepts, risks and diversification.", "EDUCATION"],
                ["Financial goal setting", "Turn big financial ideas into clear, achievable goals.", "PLANNING"]
              ].map(([title, description, tag]) => (
                <div className="panel lesson-card" key={title}>
                  <BookOpen size={23} />
                  <span>{tag}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <button onClick={() => alert("Lesson content coming soon!")}>
                    Explore lesson <ChevronRight size={16} />
                  </button>
                </div>
              ))}
            </div>
            <p className="notice">Educational content only. Wealthora does not execute investments.</p>
          </section>
        )}

        {activeTab === "Rewards" && (
          <section className="page-section">
            <h3>Your rewards</h3>
            <p className="page-description">Explore demo points and healthy financial habits.</p>
            <div className="panel rewards-panel">
              <Gift size={38} />
              <p>YOUR DEMO POINTS</p>
              <h1>250 points</h1>
              <span>Rewards are illustrative and cannot be redeemed for cash.</span>
            </div>
            <div className="panel">
              <h3>Build healthy habits</h3>
              <p className="page-description">Review your budget, learn a new money concept and keep your goals organised.</p>
            </div>
          </section>
        )}

        {activeTab === "Profile" && (
          <section className="page-section">
            <h3>Your profile</h3>
            <p className="page-description">Manage your Wealthora experience.</p>
            <div className="panel profile-panel">
              <div className="profile-avatar"><User size={32} /></div>
              <h3>Wealthora Member</h3>
              <p>Welcome to your financial learning space.</p>
              <div className="profile-row"><span>Membership</span><strong>Free plan</strong></div>
              <div className="profile-row"><span>App version</span><strong>1.0.0</strong></div>
            </div>
          </section>
        )}

        {activeTab === "Premium" && (
          <section className="page-section">
            <div className="premium-hero">
              <Sparkles size={35} />
              <h1>Wealthora Plus</h1>
              <p>Explore an enhanced financial wellness experience.</p>
              <h2>₦1,500 <small>/ month</small></h2>
              <span>Illustrative pricing for the prototype.</span>
            </div>
            <div className="panel">
              <h3>Premium features preview</h3>
              <p className="page-description">Advanced goal insights, expanded learning resources and extra planning tools.</p>
              <button className="primary-button" onClick={() => alert("Premium subscriptions are not active in this prototype.")}>
                Preview Plus
              </button>
            </div>
          </section>
        )}

        <footer className="footer">
          Wealthora © 2027 · Save smarter. Grow steadily.
        </footer>
      </main>

      <nav className="mobile-nav">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={activeTab === item.name ? "selected" : ""}
              onClick={() => setActiveTab(item.name)}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
