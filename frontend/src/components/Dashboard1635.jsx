import React, { useEffect, useMemo, useRef, useState } from 'react';
import '../index.css';
import './dashboard-16-35.css';

/**
 * PUBLIC_INTERFACE
 * Dashboard1635 renders the pixel-accurate Dashboard (Figma screen 16:35).
 * - Static assets are referenced from /assets/figmaimages as provided by the design extractor.
 * - JS behaviors from assets/dashboard-16-35.js are ported via React hooks (menu active state, search focus class, donut ring calculation).
 */
export default function Dashboard1635() {
  // Track active menu item
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const menuItems = useMemo(
    () => ['Dashboard', 'Vital Task', 'My Task', 'Task Categories', 'Settings', 'Help'],
    []
  );

  // Search focus management (toggle a CSS class on focus/blur)
  const searchWrapRef = useRef(null);
  const onSearchFocus = () => searchWrapRef.current?.classList.add('focus');
  const onSearchBlur = () => searchWrapRef.current?.classList.remove('focus');

  // Percent values for the status donuts
  const donuts = [
    { key: 'completed', pct: 84, cls: 'ring-green', label: 'Completed', dotCls: 'dot-green' },
    { key: 'inprogress', pct: 46, cls: 'ring-amber', label: 'In Progress', dotCls: 'dot-amber' },
    { key: 'notstarted', pct: 13, cls: 'ring-red', label: 'Not Started', dotCls: 'dot-red' },
  ];

  // Compute ring dashoffsets similar to assets JS
  const circleProps = (pct) => {
    const r = 54;
    const C = 2 * Math.PI * r;
    return {
      dasharray: C.toFixed(3),
      dashoffset: (C * (1 - pct / 100)).toFixed(2),
    };
  };

  useEffect(() => {
    // no-op: kept to show potential dynamic updates for donuts if pct changes
  }, []);

  return (
    <div className="app">
      <aside className="sidebar" aria-label="Side Navigation">
        <div className="sidebar-inner">
          <div className="profile">
            <img className="avatar" src="/assets/figmaimages/figma_image_16_41.png" alt="User avatar" />
            <div className="profile-info">
              <div className="name">Sundar Gurung</div>
              <div className="email">sundargurung360@gmail.com</div>
            </div>
          </div>

          <nav className="menu" aria-label="Primary">
            {menuItems.map((label) => (
              <a
                key={label}
                className={`menu-item ${activeMenu === label ? 'active' : ''}`}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveMenu(label);
                }}
                aria-current={activeMenu === label ? 'page' : undefined}
              >
                {label === 'Dashboard' && (
                  <img className="mi-icon" src="/assets/figmaimages/figma_image_351_773.svg" alt="Dashboard icon" />
                )}
                {label === 'Vital Task' && <span className="mi-icon mi-thin" aria-hidden="true" />}
                {label === 'My Task' && (
                  <img className="mi-icon" src="/assets/figmaimages/figma_image_25_226_21_143.svg" alt="My Task icon" />
                )}
                {['Task Categories', 'Settings', 'Help'].includes(label) && (
                  <span className="mi-icon" aria-hidden="true" />
                )}
                <span className="mi-label">{label}</span>
              </a>
            ))}
          </nav>

          <a className="menu-item logout" href="#">
            <span className="mi-icon" aria-hidden="true" />
            <span className="mi-label">Logout</span>
          </a>
        </div>
      </aside>

      <header className="header">
        <div className="brand">Dashboard</div>
        <div className="header-center">
          <div className="search" ref={searchWrapRef}>
            <input
              type="text"
              placeholder="Search your task here..."
              aria-label="Search your task here"
              onFocus={onSearchFocus}
              onBlur={onSearchBlur}
            />
            <button className="search-btn" aria-label="Search">
              <img src="/assets/figmaimages/figma_image_26_126.svg" alt="Search" />
            </button>
          </div>
        </div>
        <div className="header-actions">
          <button className="icon-btn" aria-label="Notifications">
            <img src="/assets/figmaimages/figma_image_26_127_25_271.svg" alt="Notifications" />
          </button>
          <button className="icon-btn" aria-label="Calendar">
            <img src="/assets/figmaimages/figma_image_28_1730_28_1722.svg" alt="Calendar" />
          </button>
          <div className="date" aria-live="polite">
            <div className="day">Tuesday</div>
            <div className="date-str">20/06/2023</div>
          </div>
        </div>
      </header>

      <main className="main">
        <section className="welcome">
          <div className="welcome-left">
            <h1 className="welcome-title">Welcome back, Sundar</h1>
            <img className="wave" src="/assets/figmaimages/figma_image_307_292_307_177.svg" alt="Wave" />
          </div>
          <div className="welcome-right">
            <img className="avatar-s" src="/assets/figmaimages/figma_image_37_42.png" alt="Teammate" />
            <img className="avatar-s" src="/assets/figmaimages/figma_image_37_45.png" alt="Teammate" />
            <img className="avatar-s" src="/assets/figmaimages/figma_image_37_47.png" alt="Teammate" />
            <img className="avatar-s" src="/assets/figmaimages/figma_image_37_49.png" alt="Teammate" />
            <span className="more-chip">+4</span>
            <button className="invite">
              <img src="/assets/figmaimages/figma_image_313_3731_313_3721.svg" alt="Invite" />
              <span>Invite</span>
            </button>
          </div>
        </section>

        <section className="board">
          <div className="board-inner">
            <div className="col left">
              <div className="card tasks">
                <div className="tasks-tabs">
                  <div className="tab active">To-Do</div>
                  <div className="tab-status">
                    <span className="status-dot"></span>
                    <img className="status-badge" src="/assets/figmaimages/figma_image_318_1832.svg" alt="Pending" />
                  </div>
                </div>

                <div className="tasks-date">
                  <span className="date-title">20 June</span>
                  <span className="date-pill">Today</span>
                </div>

                <div className="task-item">
                  <img className="t-thumb" src="/assets/figmaimages/figma_image_318_1846.png" alt="Task thumbnail" />
                  <div className="t-body">
                    <h3 className="t-title">Attend Nischal’s Birthday Party</h3>
                    <p className="t-desc">
                      Buy gifts on the way and pick up cake from the bakery. (6 PM | Fresh Elements).....
                    </p>
                    <div className="t-meta">
                      <span>Priority: Moderate</span>
                      <span>Status: Not Started</span>
                      <span className="created">Created on: 20/06/2023</span>
                    </div>
                  </div>
                  <button className="t-menu" aria-label="Open task menu">•••</button>
                </div>

                <div className="task-item">
                  <img className="t-thumb" src="/assets/figmaimages/figma_image_318_2037.png" alt="Task thumbnail" />
                  <div className="t-body">
                    <h3 className="t-title">Landing Page Design for TravelDays</h3>
                    <p className="t-desc">
                      Get the work done by EOD and discuss with client before leaving. (4 PM | Meeting Room)
                    </p>
                    <div className="t-meta">
                      <span>Priority: Moderate</span>
                      <span>Status: In Progress</span>
                      <span className="created">Created on: 20/06/2023</span>
                    </div>
                  </div>
                  <button className="t-menu" aria-label="Open task menu">•••</button>
                </div>

                <div className="task-item">
                  <img className="t-thumb" src="/assets/figmaimages/figma_image_318_2059.png" alt="Task thumbnail" />
                  <div className="t-body">
                    <h3 className="t-title">Presentation on Final Product</h3>
                    <p className="t-desc">
                      Make sure everything is functioning and all the necessities are properly met. Prepare the team and
                      get the documents ready for...
                    </p>
                    <div className="t-meta">
                      <span>Priority: Moderate</span>
                      <span>Status: In Progress</span>
                      <span className="created">Created on: 19/06/2023</span>
                    </div>
                  </div>
                  <button className="t-menu" aria-label="Open task menu">•••</button>
                </div>

                <hr className="tasks-divider" />
              </div>
            </div>

            <div className="col right">
              <div className="card status-card">
                <div className="card-head">
                  <img src="/assets/figmaimages/figma_image_318_1918.svg" alt="Task complete icon" className="head-icon" />
                  <div className="head-title">Task Status</div>
                </div>
                <div className="donuts">
                  {donuts.map((d) => {
                    const { dasharray, dashoffset } = circleProps(d.pct);
                    return (
                      <div className="donut" key={d.key}>
                        <svg viewBox="0 0 120 120" className={`ring ${d.cls}`} aria-label={`${d.label} ${d.pct} percent`}>
                          <circle className="base" cx="60" cy="60" r="54" />
                          <circle
                            className="meter"
                            cx="60"
                            cy="60"
                            r="54"
                            strokeDasharray={dasharray}
                            strokeDashoffset={dashoffset}
                          />
                        </svg>
                        <div className="pct">{d.pct}%</div>
                        <div className="legend">
                          <span className={`dot ${d.dotCls}`} />
                          {d.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="card completed-card">
                <div className="card-head">
                  <div className="head-icon-multi">
                    <img src="/assets/figmaimages/figma_image_318_1980.svg" alt="Book" />
                    <img src="/assets/figmaimages/figma_image_318_1981.svg" alt="Book detail" />
                  </div>
                  <div className="head-title green">Completed Task</div>
                </div>

                <div className="done-item">
                  <img className="done-thumb" src="/assets/figmaimages/figma_image_318_1953.png" alt="Walk the dog" />
                  <div className="done-body">
                    <div className="done-title">Walk the dog</div>
                    <div className="done-desc">Take the dog to the park and bring treats as well.</div>
                    <div className="done-status">Status: Completed</div>
                    <div className="done-meta">Completed 2 days ago.</div>
                  </div>
                </div>

                <div className="done-item">
                  <img className="done-thumb" src="/assets/figmaimages/figma_image_318_1967.png" alt="Conduct client meeting" />
                  <div className="done-body">
                    <div className="done-title">Conduct Client Meeting</div>
                    <div className="done-desc">Conduct meeting and finalize the requirement specification.</div>
                    <div className="done-status">Status: Completed</div>
                    <div className="done-meta">Completed 2 days ago.</div>
                  </div>
                </div>

                <div className="done-item">
                  <img className="done-thumb" src="/assets/figmaimages/figma_image_318_1967.png" alt="Conduct meeting" />
                  <div className="done-body">
                    <div className="done-title">Conduct meeting</div>
                    <div className="done-desc">Meet with the client and finalize requirements.</div>
                    <div className="done-status">Status: Completed</div>
                    <div className="done-meta">Completed 2 days ago.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
