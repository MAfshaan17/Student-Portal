import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  Bell, BriefcaseBusiness, CalendarDays, ChevronDown, CircleHelp, ClipboardCheck,
  Download, FileBadge, GraduationCap, LayoutDashboard, LogOut, Menu, Printer,
  Settings, UserRound, UsersRound, X
} from "lucide-react";

const student = {
  name: "ABHAY YAGATI",
  usn: "01JST24UIS003",
  department: "Information Science and Engineering",
  semester: "I Semester",
  college: "SJCE",
};

export const subjects = [
  { no: 1, code: "SAMPLE-M101", name: "M1 – Engineering Mathematics I", type: "Theory", credits: 4, points: 0, grade: "F" },
  { no: 2, code: "SAMPLE-CY101", name: "Engineering Chemistry", type: "Theory", credits: 4, points: 0, grade: "F" },
  { no: 3, code: "SAMPLE-CS101", name: "C Programming", type: "Theory", credits: 4, points: 0, grade: "F" },
  { no: 4, code: "SAMPLE-MA102", name: "Linear Algebra", type: "Theory", credits: 4, points: 0, grade: "F" },
  { no: 5, code: "SAMPLE-CAD151", name: "CAD Laboratory", type: "Practical", credits: 3, points: 0, grade: "F" },
  { no: 6, code: "SAMPLE-UNX152", name: "UNIX Programming Laboratory", type: "Practical", credits: 3, points: 0, grade: "F" },
];

function Login() {
  const [show, setShow] = useState(false);
  const [usn, setUsn] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (usn.trim().toUpperCase() === student.usn && password) {
      localStorage.setItem("jss_session", "student");
      navigate("/dashboard");
    } else {
      setError("Enter the demo USN and any password.");
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <div className="logo-mark">JSS</div>
          <div>
            <h1>JSS SCIENCE AND TECHNOLOGY UNIVERSITY</h1>
            <p>MYSURU · STUDENT E-GOVERNANCE</p>
          </div>
        </div>
        <form onSubmit={submit}>
          <h2>Student Login</h2>
          <label>USN / Register Number
            <input value={usn} onChange={(e) => setUsn(e.target.value)} placeholder="01JST24UIS003" />
          </label>
          <label>Password
            <div className="password-field">
              <input type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" />
              <button type="button" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
            </div>
          </label>
          <div className="login-options">
            <label className="check"><input type="checkbox" /> Remember me</label>
            <button type="button" className="text-button" onClick={() => alert("Demo: contact the university Controller Office.")}>Forgot password?</button>
          </div>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-button" type="submit">Login</button>
        </form>
        <p className="demo-note">Demo USN: <strong>01JST24UIS003</strong> · Use any password</p>
      </section>
    </main>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const menu = [
    { label: "Student Profile", path: "/profile", icon: UserRound },
    { label: "Exam Application", path: "/exam-application", icon: ClipboardCheck },
    { label: "Online Services", path: "/services", icon: BriefcaseBusiness },
    { label: "Theory Time Table", path: "/timetable", icon: CalendarDays },
    { label: "Download Hall Ticket", path: "/hall-ticket", icon: Download },
    { label: "Results", path: "/results", icon: GraduationCap },
    { label: "RV / PC Application", path: "/rvpc", icon: FileBadge },
    { label: "Notifications", path: "/notifications", icon: Bell },
    { label: "Help and Support", path: "/help", icon: CircleHelp },
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="icon-button menu-toggle" onClick={() => setMobileOpen(!mobileOpen)}><Menu /></button>
        <div className="university-brand">
          <div className="logo-mark small">JSS</div>
          <div><b>JSS STU</b><span>Student E-Governance Portal</span></div>
        </div>
        <div className="top-actions">
          <button className="icon-button" onClick={() => navigate("/notifications")}><Bell /><i /></button>
          <div className="top-profile"><div className="avatar">AY</div><span>{student.name}<small>{student.usn}</small></span></div>
        </div>
      </header>
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <button className="sidebar-close" onClick={() => setMobileOpen(false)}><X /></button>
        <nav>
          {menu.map((item) => {
            const Icon = item.icon;
            return <Link key={item.path} className={location.pathname === item.path ? "active" : ""} to={item.path} onClick={() => setMobileOpen(false)}><Icon /><span>{item.label}</span></Link>;
          })}
          <button onClick={() => { localStorage.removeItem("jss_session"); navigate("/login"); }}><LogOut /><span>Logout</span></button>
        </nav>
      </aside>
      {mobileOpen && <div className="overlay" onClick={() => setMobileOpen(false)} />}
      <main className="content">{children}</main>
    </div>
  );
}

function Dashboard() {
  const navigate = useNavigate();
  const tiles = [
    { title: "Academic", icon: GraduationCap, path: "/academic" },
    { title: "Pre-Exam", icon: ClipboardCheck, path: "/exam-application" },
    { title: "Attendance", icon: UsersRound, path: "/attendance" },
    { title: "During Exam", icon: CalendarDays, path: "/timetable" },
    { title: "Results", icon: FileBadge, path: "/results" },
  ];
  return (
    <Shell>
      <div className="page-heading"><div><span>STUDENT DASHBOARD</span><h1>Welcome, {student.name}</h1></div><p><b>Academic Year</b><br />2024–25</p></div>
      <section className="profile-strip">
        <div className="profile-photo">AY</div>
        <div><span>Student Name</span><b>{student.name}</b></div>
        <div><span>USN</span><b>{student.usn}</b></div>
        <div><span>Department</span><b>Information Science & Engineering</b></div>
        <div><span>Semester</span><b>{student.semester}</b></div>
      </section>
      <section className="tile-grid">
        {tiles.map(({ title, icon: Icon, path }) => <button key={title} onClick={() => navigate(path)}><Icon /><span>{title}</span></button>)}
      </section>
      <section className="dashboard-grid">
        <article className="panel"><div className="panel-title"><h2>Academic Summary</h2><GraduationCap /></div><div className="summary-row"><span>Current Semester</span><b>I</b></div><div className="summary-row"><span>Registered Credits</span><b>22</b></div><div className="summary-row"><span>Student Status</span><b className="status-warning">Active</b></div></article>
        <article className="panel"><div className="panel-title"><h2>Attendance Overview</h2><UsersRound /></div><div className="attendance-ring"><strong>78%</strong><span>Overall</span></div></article>
        <article className="panel result-preview"><div className="panel-title"><h2>Latest Result</h2><Link to="/results">View Result</Link></div><p>I Semester Examination · January 2026</p><div className="fail-summary"><strong>4</strong><span>Failed subjects</span></div></article>
        <article className="panel"><div className="panel-title"><h2>Notifications</h2><Bell /></div><ul className="notice-list"><li><b>Examination application</b><span>Registration open</span></li><li><b>I Semester result</b><span>Demonstration record published</span></li></ul></article>
      </section>
    </Shell>
  );
}

function Results() {
  const [semester, setSemester] = useState("I");
  const registered = subjects.reduce((sum, item) => sum + item.credits, 0);
  const earned = subjects.filter((item) => item.grade !== "F").reduce((sum, item) => sum + item.credits, 0);
  return (
    <Shell>
      <div className="page-heading">
        <div><span>EXAMINATION RESULTS</span><h1>Semester Result</h1></div>
        <div className="heading-actions">
          <select value={semester} onChange={(e) => setSemester(e.target.value)}><option>I</option><option>II</option><option>III</option></select>
          <button className="secondary-button" onClick={() => window.print()}><Printer /> Print</button>
          <button className="primary-button small" onClick={() => window.print()}><Download /> Download PDF</button>
        </div>
      </div>
      <section className="result-sheet">
        <div className="demonstration-banner">DEMONSTRATION RECORD — This is simulated academic data for a student portal prototype and is not an official university result.</div>
        <div className="sheet-header">
          <div className="logo-mark">JSS</div>
          <div><h2>JSS SCIENCE AND TECHNOLOGY UNIVERSITY, MYSURU</h2><p>Sri Jayachamarajendra College of Engineering · College Code: 1002</p></div>
        </section>
        <h3 className="sheet-section-title">SEMESTER {semester} EXAMINATION RESULT</h3>
        <div className="student-result-info">
          <div><span>USN</span><b>{student.usn}</b></div><div><span>Student Name</span><b>{student.name}</b></div>
          <div><span>Department</span><b>Information Science and Engineering</b></div><div><span>Examination</span><b>I Semester · January 2026</b></div>
        </div>
        <div className="table-wrap"><table className="result-table">
          <thead><tr><th>Sl. No.</th><th>Course Code</th><th>Course Name</th><th>Th./Pr.</th><th>Credits (A)</th><th>Grade Points (B)</th><th>Credit Points (A×B)</th><th>Result Grade</th></tr></thead>
          <tbody>{subjects.map((item) => <tr key={item.no}><td>{item.no}</td><td>{item.code}</td><td className="subject-name">{item.name}</td><td>{item.type}</td><td>{item.credits}</td><td>{item.points}</td><td>{item.credits * item.points}</td><td><span className="fail-grade"><b>{item.grade}</b> Fail</span></td></tr>)}</tbody>
        </table></div>
        <h3 className="sheet-section-title">RESULT SUMMARY</h3>
        <div className="result-summary">
          <div><span>Total Registered Credits</span><b>{registered}</b></div><div><span>Total Earned Credits</span><b>{earned}</b></div>
          <div><span>Passed Subjects</span><b>0</b></div><div><span>Failed Subjects</span><b>6</b></div>
          <div><span>Semester SGPA</span><b>Not available</b></div><div><span>Overall CGPA</span><b>Not available</b></div>
          <div><span>College Code</span><b>1002</b></div><div><span>Overall Result</span><b className="result-fail">FAIL</b></div>
        </div>
      </section>
    </Shell>
  );
}

function Protected() {
  return localStorage.getItem("jss_session") ? null : <Navigate to="/login" replace />;
}

function Page({ title, description }: { title: string; description: string }) {
  return (
    <Shell>
      <div className="page-heading"><div><span>STUDENT SERVICES</span><h1>{title}</h1></div></div>
      <section className="panel service-panel">
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="service-actions">
          <button className="primary-button small" onClick={() => alert(`${title} request submitted in this prototype.`)}>Submit Request</button>
          <button className="secondary-button" onClick={() => alert("Your prototype records have been refreshed.")}>Refresh Status</button>
        </div>
      </section>
    </Shell>
  );
}

function Profile() {
  return (
    <Shell>
      <div className="page-heading"><div><span>STUDENT INFORMATION</span><h1>Student Profile</h1></div></div>
      <section className="profile-page">
        <article className="profile-card-large"><div className="profile-photo large">AY</div><h2>{student.name}</h2><p>{student.usn}</p></article>
        <article className="panel profile-details">
          <div><span>University</span><b>JSS Science and Technology University</b></div><div><span>College</span><b>Sri Jayachamarajendra College of Engineering</b></div>
          <div><span>College Code</span><b>1002</b></div><div><span>Degree</span><b>Bachelor of Engineering</b></div>
          <div><span>Department</span><b>{student.department}</b></div><div><span>Semester</span><b>{student.semester}</b></div>
          <div><span>Academic Year</span><b>2024–25</b></div><div><span>University Code</span><b>052</b></div>
        </article>
      </section>
    </Shell>
  );
}

function Academic() {
  return (
    <Shell>
      <div className="page-heading"><div><span>ACADEMIC RECORDS</span><h1>Academic Information</h1></div></div>
      <section className="panel"><h2>I Semester · Registered Subjects</h2><div className="table-wrap"><table className="result-table"><thead><tr><th>Course Code</th><th>Subject</th><th>Type</th><th>Credits</th><th>Grade</th></tr></thead><tbody>{subjects.map((s) => <tr key={s.no}><td>{s.code}</td><td className="subject-name">{s.name}</td><td>{s.type}</td><td>{s.credits}</td><td><span className="fail-grade">F – Fail</span></td></tr>)}</tbody></table></div></section>
    </Shell>
  );
}

function Attendance() {
  const records = subjects.map((s, i) => ({ name: s.name, attended: [18, 20, 16, 15, 21, 19][i], conducted: [24, 24, 22, 21, 26, 24][i] }));
  return (
    <Shell>
      <div className="page-heading"><div><span>ATTENDANCE</span><h1>Attendance Register</h1></div></div>
      <section className="dashboard-grid attendance-cards">{records.map((r) => { const percent = Math.round(r.attended / r.conducted * 100); return <article className="panel"><h3>{r.name}</h3><strong className={percent < 75 ? "low-attendance" : ""}>{percent}%</strong><p>{r.attended} attended / {r.conducted} conducted</p></article>; })}</section>
    </Shell>
  );
}

function Timetable() {
  const exam = subjects.map((s, i) => ({ ...s, date: ["28 Jan 2026", "30 Jan 2026", "02 Feb 2026", "04 Feb 2026", "06 Feb 2026", "08 Feb 2026"][i], time: i % 2 ? "2:00 PM – 5:00 PM" : "10:00 AM – 1:00 PM" }));
  return (
    <Shell><div className="page-heading"><div><span>EXAMINATIONS</span><h1>Theory Time Table</h1></div><button className="secondary-button" onClick={() => window.print()}><Download /> Download PDF</button></div><section className="panel"><div className="table-wrap"><table className="result-table"><thead><tr><th>Course Code</th><th>Subject</th><th>Date</th><th>Time</th><th>Venue</th></tr></thead><tbody>{exam.map((e) => <tr key={e.no}><td>{e.code}</td><td className="subject-name">{e.name}</td><td>{e.date}</td><td>{e.time}</td><td>College Exam Hall 1</td></tr>)}</tbody></table></div></section></Shell>
  );
}

function Admin() {
  return (
    <Shell>
      <div className="page-heading"><div><span>UNIVERSITY CONTROLLER OFFICE</span><h1>Admin Portal</h1></div></div>
      <section className="tile-grid admin-grid">
        {["Search Student", "Academic Records", "Publish Results", "Exam Applications", "Timetable", "Hall Tickets", "RV / PC", "Notifications"].map((title) => <button key={title} onClick={() => alert(`${title} management is ready for administrator access.`)}><Settings /><span>{title}</span></button>)}
      </section>
    </Shell>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/dashboard" element={localStorage.getItem("jss_session") ? <Dashboard /> : <Navigate to="/login" replace />} />
      <Route path="/results" element={localStorage.getItem("jss_session") ? <Results /> : <Navigate to="/login" replace />} />
      <Route path="/profile" element={localStorage.getItem("jss_session") ? <Profile /> : <Navigate to="/login" replace />} />
      <Route path="/academic" element={localStorage.getItem("jss_session") ? <Academic /> : <Navigate to="/login" replace />} />
      <Route path="/attendance" element={localStorage.getItem("jss_session") ? <Attendance /> : <Navigate to="/login" replace />} />
      <Route path="/timetable" element={localStorage.getItem("jss_session") ? <Timetable /> : <Navigate to="/login" replace />} />
      <Route path="/exam-application" element={localStorage.getItem("jss_session") ? <Page title="Exam Application" description="Select an examination, confirm your I Semester subjects and submit the application fee details." /> : <Navigate to="/login" replace />} />
      <Route path="/services" element={localStorage.getItem("jss_session") ? <Page title="Online Services" description="Request bonafide certificates, study certificates, transcripts and academic documents." /> : <Navigate to="/login" replace />} />
      <Route path="/hall-ticket" element={localStorage.getItem("jss_session") ? <Page title="Download Hall Ticket" description="Hall tickets are available only after examination application approval." /> : <Navigate to="/login" replace />} />
      <Route path="/rvpc" element={localStorage.getItem("jss_session") ? <Page title="RV / PC Application" description="Apply for revaluation or photocopy of any I Semester subject." /> : <Navigate to="/login" replace />} />
      <Route path="/notifications" element={localStorage.getItem("jss_session") ? <Page title="Notifications" description="Examination registrations, result updates and official university announcements." /> : <Navigate to="/login" replace />} />
      <Route path="/help" element={localStorage.getItem("jss_session") ? <Page title="Help and Support" description="Create a support ticket for examination, result or application-related queries." /> : <Navigate to="/login" replace />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
