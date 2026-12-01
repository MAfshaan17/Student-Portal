import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  Bell, CalendarDays, CircleHelp, ClipboardCheck,
  Download, FileBadge, GraduationCap, LayoutDashboard, LogOut, Menu, Printer,
  Settings, UserRound, UsersRound, X
} from "lucide-react";
import { ApiError, loginStudent } from "./api";

const student = {
  name: "ABHAY YAGATI",
  usn: "01JST24UIS003",
  department: "Information Science and Engineering",
  semester: "V Semester",
  college: "SJCE",
};

export const subjects = [
  { no: 1, code: "24MA101", name: "M1 – Engineering Mathematics I", type: "Theory", credits: 4, points: 0, grade: "F" },
  { no: 2, code: "24CH101", name: "Engineering Chemistry", type: "Theory", credits: 4, points: 0, grade: "F" },
  { no: 3, code: "24CV110", name: "C Programming", type: "Theory", credits: 4, points: 0, grade: "F" },
  { no: 4, code: "24MA102", name: "Linear Algebra", type: "Theory", credits: 4, points: 0, grade: "F" },
  { no: 5, code: "24ME151", name: "CAD Laboratory", type: "Practical", credits: 3, points: 0, grade: "F" },
  { no: 6, code: "24CS152", name: "UNIX Programming Laboratory", type: "Practical", credits: 3, points: 0, grade: "F" },
];

const semesterResults = {
  "I": {
    title: "FIRST SEMESTER · AUGUST / SEPTEMBER 2026 BETTERMENT",
    exam: "August / September 2026 Betterment",
    subjects,
    sgpa: "Not available",
    cgpa: "Not available",
  },
  "II": {
    title: "SECOND SEMESTER · AUGUST / SEPTEMBER 2025",
    exam: "August / September 2025",
    sgpa: "8.26",
    cgpa: "8.34",
    subjects: [
      { no: 1, code: "24MA210", name: "Engineering Mathematics - II", type: "Theory", credits: 4, points: 9, grade: "A" },
      { no: 2, code: "24PH210", name: "Engineering Physics", type: "Theory", credits: 4, points: 8, grade: "B" },
      { no: 3, code: "24EE210", name: "Elements of Electrical Engineering", type: "Theory", credits: 3, points: 8, grade: "B" },
      { no: 4, code: "24ME211", name: "Elements of Mechanical Engineering", type: "Theory", credits: 3, points: 7, grade: "C" },
      { no: 5, code: "24CS211", name: "C Programming", type: "Theory", credits: 4, points: 9, grade: "A" },
      { no: 6, code: "24HU220", name: "Innovation & Design Thinking", type: "Theory", credits: 1, points: 8, grade: "B" },
      { no: 7, code: "24HU210", name: "Kannada", type: "Theory", credits: 0, points: 0, grade: "Pass" },
    ],
  },
  "III": {
    title: "THIRD SEMESTER · MARCH 2026",
    exam: "March 2026",
    sgpa: "9.01",
    cgpa: "8.86",
    subjects: [
      { no: 1, code: "24MA313", name: "Engineering Mathematics - III", type: "Theory", credits: 3, points: 9, grade: "A" },
      { no: 2, code: "24IS410", name: "Design & Analysis of Algorithms", type: "Theory", credits: 3, points: 9, grade: "A" },
      { no: 3, code: "24IS420", name: "Formal Language and Automata Theory", type: "Theory", credits: 4, points: 8, grade: "B" },
      { no: 4, code: "24IS430", name: "Software Engineering", type: "Theory", credits: 4, points: 8, grade: "B" },
      { no: 5, code: "24IS440", name: "UNIX Programming", type: "Theory", credits: 4, points: 7, grade: "C" },
      { no: 6, code: "24IS46L", name: "Design & Analysis of Algorithms Laboratory", type: "Practical", credits: 1.5, points: 9, grade: "A" },
      { no: 7, code: "24HU412", name: "Environmental Studies", type: "Theory", credits: 2, points: 8, grade: "B" },
      { no: 8, code: "24ME4520E", name: "Organizational Behavior", type: "Theory", credits: 3, points: 9, grade: "A" },
    ],
  },
  "IV": {
    title: "FOURTH SEMESTER · SEPTEMBER 2026",
    exam: "September 2026",
    sgpa: "8.27",
    cgpa: "8.42",
    subjects: [
      { no: 1, code: "24MA413", name: "Linear Algebra", type: "Theory", credits: 3, points: 9, grade: "A" },
      { no: 2, code: "24IS410", name: "Design & Analysis of Algorithms", type: "Theory", credits: 3, points: 9, grade: "A" },
      { no: 3, code: "24IS420", name: "Formal Language and Automata Theory", type: "Theory", credits: 4, points: 8, grade: "B" },
      { no: 4, code: "24IS430", name: "Software Engineering", type: "Theory", credits: 4, points: 8, grade: "B" },
      { no: 5, code: "24IS440", name: "UNIX Programming", type: "Theory", credits: 4, points: 7, grade: "C" },
      { no: 6, code: "24IS46L", name: "Design & Analysis of Algorithms Laboratory", type: "Practical", credits: 1.5, points: 9, grade: "A" },
      { no: 7, code: "24HU412", name: "Environmental Studies", type: "Theory", credits: 2, points: 8, grade: "B" },
      { no: 8, code: "24ME4520E", name: "Organizational Behavior", type: "Theory", credits: 3, points: 9, grade: "A" },
    ],
  },
};

const feePerSubject = 1000;
const semesterOptions = ["I", "II", "III", "IV", "V"] as const;
type Semester = typeof semesterOptions[number];
const isSemester = (value: string): value is Semester =>
  semesterOptions.some((semester) => semester === value);

function Login() {
  const [show, setShow] = useState(false);
  const [usn, setUsn] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const session = await loginStudent(usn.trim(), password);
      localStorage.setItem("jss_session", session.access_token);
      localStorage.setItem("jss_role", session.role);
      navigate("/dashboard");
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Login failed. Please try again.");
    } finally {
      setSubmitting(false);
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
            <button type="button" className="text-button" onClick={() => alert("Please contact the University Controller Office to reset your password.")}>Forgot password?</button>
          </div>
          {error && <p className="form-error" role="alert" aria-live="assertive">{error}</p>}
          <button className="primary-button" type="submit" disabled={submitting} aria-live="polite">{submitting ? "Signing in…" : "Login"}</button>
        </form>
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
    { label: "Theory Time Table", path: "/timetable", icon: CalendarDays },
    { label: "Download Hall Ticket", path: "/hall-ticket", icon: Download },
    { label: "Results", path: "/results", icon: GraduationCap },
    { label: "RV / PC Application", path: "/rvpc", icon: FileBadge },
    { label: "RV / PC Application Status", path: "/rvpc-status", icon: ClipboardCheck },
    { label: "RV / PC Result", path: "/rvpc-result", icon: FileBadge },
    { label: "Convocation Application", path: "/convocation", icon: GraduationCap },
    { label: "Change Password", path: "/change-password", icon: Settings },
    { label: "Notifications", path: "/notifications", icon: Bell },
    { label: "Help and Support", path: "/help", icon: CircleHelp },
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="icon-button menu-toggle" onClick={() => setMobileOpen(!mobileOpen)}><Menu /></button>
        <div className="university-brand">
          <div className="logo-mark small">JSS</div>
          <div><b>052 - JSS SCIENCE AND TECHNOLOGY UNIVERSITY, MYSURU</b><span>Student E-Governance Portal</span></div>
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
          <button onClick={() => { localStorage.removeItem("jss_session"); localStorage.removeItem("jss_role"); navigate("/login"); }}><LogOut /><span>Logout</span></button>
        </nav>
      </aside>
      {mobileOpen && <div className="overlay" onClick={() => setMobileOpen(false)} />}
      <main className="content">{children}</main>
      <nav className="bottom-nav">
        <Link to="/dashboard"><LayoutDashboard /><span>Home</span></Link>
        <Link to="/academic"><GraduationCap /><span>Academic</span></Link>
        <Link to="/results"><FileBadge /><span>Results</span></Link>
        <Link to="/profile"><UserRound /><span>Profile</span></Link>
      </nav>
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
      <div className="page-heading"><div><span>STUDENT DASHBOARD</span><h1>Welcome, {student.name}</h1></div><p><b>Academic Year</b><br />2026–27</p></div>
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
        <article className="panel"><div className="panel-title"><h2>Academic Summary</h2><GraduationCap /></div><div className="summary-row"><span>Current Semester</span><b>V</b></div><div className="summary-row"><span>Registered Credits</span><b>Not published</b></div><div className="summary-row"><span>Student Status</span><b className="status-warning">Active</b></div></article>
        <article className="panel"><div className="panel-title"><h2>Attendance Overview</h2><UsersRound /></div><div className="attendance-ring"><strong>78%</strong><span>Overall</span></div></article>
        <article className="panel result-preview"><div className="panel-title"><h2>Latest Result</h2><Link to="/results">View Result</Link></div><p>I Semester Betterment · August / September 2026</p><div className="fail-summary"><strong>6</strong><span>Failed subjects</span></div></article>
        <article className="panel"><div className="panel-title"><h2>Notifications</h2><Bell /></div><ul className="notice-list"><li><b>Betterment examination application</b><span>August / September 2026 registration open</span></li><li><b>I Semester result</b><span>Betterment result sheet published</span></li></ul></article>
      </section>
    </Shell>
  );
}

function Results() {
  const [semester, setSemester] = useState<Semester>("I");
  const result = semester === "V" ? null : semesterResults[semester];
  const resultSubjects = result?.subjects ?? [];
  const registered = resultSubjects.reduce((sum, item) => sum + item.credits, 0);
  const passed = resultSubjects.filter((item) => item.grade !== "F").length;
  const failed = resultSubjects.length - passed;
  const earned = resultSubjects.filter((item) => item.grade !== "F").reduce((sum, item) => sum + item.credits, 0);
  return (
    <Shell>
      <div className="page-heading">
        <div><span>EXAMINATION RESULTS</span><h1>Semester Result</h1></div>
        <div className="heading-actions">
          <select value={semester} onChange={(e) => {
            if (isSemester(e.target.value)) setSemester(e.target.value);
          }}>
            <option value="I">Semester I · Betterment</option>
            <option value="II">Semester II</option><option value="III">Semester III</option>
            <option value="IV">Semester IV</option><option value="V">Semester V</option>
          </select>
          <button className="secondary-button" onClick={() => window.print()}><Printer /> Print</button>
          <button className="primary-button small" onClick={() => window.print()}><Download /> Download PDF</button>
        </div>
      </div>
      <section className="result-sheet">
        <div className="sheet-header">
          <div className="logo-mark">JSS</div>
          <div><h2>JSS SCIENCE AND TECHNOLOGY UNIVERSITY, MYSURU</h2><p>Sri Jayachamarajendra College of Engineering · College Code: 1002</p></div>
        </div>
        {result ? <>
        <h3 className="sheet-section-title">{result.title} EXAMINATION RESULT</h3>
        <div className="student-result-info">
          <div><span>USN</span><b>{student.usn}</b></div><div><span>Student Name</span><b>{student.name}</b></div>
          <div><span>Father Name</span><b>RAVI PRAKESH Y S</b></div><div><span>Mother Name</span><b>SHREELAKSHMI</b></div>
          <div><span>Department</span><b>Information Science and Engineering</b></div><div><span>Examination</span><b>{result.exam}</b></div>
        </div>
        <div className="table-wrap"><table className="result-table">
          <thead><tr><th>Sl. No.</th><th>Course Code</th><th>Course Name</th><th>Th./Pr.</th><th>Credits (A)</th><th>Grade Points (B)</th><th>Credit Points (A×B)</th><th>Result Grade</th></tr></thead>
          <tbody>{resultSubjects.map((item) => <tr key={item.no}><td>{item.no}</td><td>{item.code}</td><td className="subject-name">{item.name}</td><td>{item.type === "Theory" ? "Th." : "Pr."}</td><td>{item.credits}</td><td>{Number(item.points).toFixed(1)}</td><td>{(item.credits * item.points).toFixed(1)}</td><td><span className={item.grade === "F" ? "fail-grade" : "pass-grade"}>{item.grade === "F" ? "F · Fail" : item.grade}</span></td></tr>)}</tbody>
        </table></div>
        <p className="passing-criteria"><b>Passing Criteria:</b> Minimum to pass — SEE 40%, CIE 50%, Aggregate 45%.</p>
        <h3 className="sheet-section-title">RESULT SUMMARY</h3>
        <div className="result-summary">
          <div><span>Total Registered Credits</span><b>{registered}</b></div><div><span>Total Earned Credits</span><b>{earned}</b></div>
          <div><span>Passed Subjects</span><b>{passed}</b></div><div><span>Failed Subjects</span><b>{failed}</b></div>
          <div><span>Semester SGPA</span><b>{result.sgpa}</b></div><div><span>Overall CGPA</span><b>{result.cgpa}</b></div>
          <div><span>College Code</span><b>1002</b></div><div><span>Overall Result</span><b className={failed ? "result-fail" : "pass-grade"}>{failed ? "FAIL" : "PASS"}</b></div>
        </div>
        <p className="record-disclaimer">Simulated academic record for demonstration; not an official university result.</p>
        </> : <div className="empty-state"><GraduationCap /><h3>Semester V result is not published yet</h3><p>Results will appear here after they are officially released.</p></div>}
      </section>
    </Shell>
  );
}

function Protected() {
  return localStorage.getItem("jss_session") ? null : <Navigate to="/login" replace />;
}

function Page({ title, description }: { title: string; description: string }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <Shell>
      <div className="page-heading"><div><span>STUDENT SERVICES</span><h1>{title}</h1></div></div>
      <section className="panel service-panel">
        <h2>{title}</h2>
        <p>{description}</p>
        {title === "Exam Application" && <div className="service-form"><label>Examination<select defaultValue="August / September 2026 - Betterment"><option>August / September 2026 - Betterment</option><option>September 2026</option></select></label><label>Semester<select defaultValue="I"><option>I</option><option>II</option><option>III</option><option>IV</option></select></label></div>}
        {title === "RV / PC Application" && <div className="service-form"><label>Application Type<select><option>Revaluation</option><option>Photocopy</option></select></label><label>Subject<select>{subjects.map((s) => <option key={s.no}>{s.name}</option>)}</select></label></div>}
        {title === "Change Password" && <div className="service-form"><label>Current Password<input type="password" /></label><label>New Password<input type="password" /></label></div>}
        {title === "Help and Support" && <div className="service-form"><label>Category<select><option>Examination</option><option>Results</option><option>Application</option><option>Technical</option></select></label><label>Issue<input placeholder="Describe your issue" /></label></div>}
        {submitted && <p className="form-success">Your request has been submitted successfully.</p>}
        <div className="service-actions">
          <button className="primary-button small" onClick={() => setSubmitted(true)}>Submit Request</button>
          <button className="secondary-button" onClick={() => setSubmitted(false)}>Clear Status</button>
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
          <div><span>Father's Name</span><b>RAVI PRAKESH Y S</b></div><div><span>Mother's Name</span><b>SHREELAKSHMI</b></div>
          <div><span>Academic Year</span><b>2026–27</b></div><div><span>University Code</span><b>052</b></div>
        </article>
      </section>
    </Shell>
  );
}

function ExamApplication() {
  const [semester, setSemester] = useState<Semester>("I");
  const [examType, setExamType] = useState("betterment");
  const [selected, setSelected] = useState<number[]>(subjects.map((subject) => subject.no));
  const [paymentState, setPaymentState] = useState(localStorage.getItem("jss_exam_payment") || "");
  const availableSubjects = semester === "V" ? [] : semesterResults[semester].subjects;
  const selectedSubjects = availableSubjects.filter((subject) => selected.includes(subject.no));
  const total = selectedSubjects.length * feePerSubject;

  const changeSemester = (value: Semester) => {
    setSemester(value);
    setSelected(value === "I" ? subjects.map((subject) => subject.no) : []);
    setPaymentState("");
  };

  const submitApplication = (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedSubjects.length) return;
    const application = {
      id: `JSS-${Date.now()}`,
      examType,
      semester,
      subjects: selectedSubjects.map((subject) => subject.name),
      fee: total,
      paymentMethod: "Visa",
      paymentStatus: "Paid (prototype)",
      applicationStatus: "Submitted",
      submittedAt: new Date().toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem("jss_exam_applications") || "[]");
    localStorage.setItem("jss_exam_applications", JSON.stringify([application, ...existing]));
    localStorage.setItem("jss_exam_payment", "paid");
    setPaymentState("paid");
  };

  return (
    <Shell>
      <div className="page-heading"><div><span>EXAMINATION SERVICES</span><h1>Exam Application</h1></div></div>
      <form className="panel exam-application" onSubmit={submitApplication}>
        <p>Select the examination and semester, verify subjects, then confirm the fee payment.</p>
        <div className="service-form">
          <label>Examination
            <select value={examType} onChange={(event) => { setExamType(event.target.value); setPaymentState(""); }}>
              <option value="betterment">August / September 2026 · Betterment</option>
              <option value="regular">Regular Examination</option>
            </select>
          </label>
          <label>Semester
            <select value={semester} onChange={(event) => {
              if (isSemester(event.target.value)) changeSemester(event.target.value);
            }}>
              {semesterOptions.map((value) => <option key={value} value={value}>Semester {value}</option>)}
            </select>
          </label>
        </div>
        <h2 className="form-section-title">Subjects for application</h2>
        {availableSubjects.length ? <div className="exam-subject-list">
          {availableSubjects.map((subject) => <label key={subject.no} className="exam-subject">
            <input type="checkbox" checked={selected.includes(subject.no)} onChange={(event) => {
              setPaymentState("");
              setSelected(event.target.checked ? [...selected, subject.no] : selected.filter((id) => id !== subject.no));
            }} />
            <span>{subject.name}<small>{subject.credits} credits · {subject.type === "Theory" ? "Theory" : "Practical"}</small></span>
          </label>)}
        </div> : <p className="empty-inline">Semester V subject registration has not been published yet.</p>}
        <div className="fee-summary">
          <div><span>Subject fees ({selectedSubjects.length} × ₹{feePerSubject})</span><b>₹{selectedSubjects.length * feePerSubject}</b></div>
          <div className="fee-total"><span>Total payable</span><b>₹{total}</b></div>
        </div>
        <p className="fee-note">Prototype fee schedule for demonstration only. No real Visa transaction or charge will be made.</p>
        {paymentState === "paid" && <div className="form-success">Application submitted · Visa payment recorded · Awaiting university approval.</div>}
        <button className="primary-button" type="submit" disabled={!selectedSubjects.length || paymentState === "paid"}>Pay ₹{total} with Visa &amp; Submit</button>
      </form>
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
  const [semester, setSemester] = useState("V");
  return (
    <Shell>
      <div className="page-heading"><div><span>EXAMINATIONS</span><h1>Theory Time Table</h1></div>
        <select className="semester-select" value={semester} onChange={(event) => setSemester(event.target.value)}>{["I", "II", "III", "IV", "V"].map((item) => <option key={item} value={item}>Semester {item}</option>)}</select>
      </div>
      <section className="panel timetable-release">
        <CalendarDays />
        <h2>Timetable releasing soon</h2>
        <p>The Semester {semester} examination timetable has not been published yet.</p>
        <span>Check notifications for the official release.</span>
      </section>
    </Shell>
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
      <Route path="/exam-application" element={localStorage.getItem("jss_session") ? <ExamApplication /> : <Navigate to="/login" replace />} />
      <Route path="/hall-ticket" element={localStorage.getItem("jss_session") ? <Page title="Download Hall Ticket" description="Hall tickets are available only after examination application approval." /> : <Navigate to="/login" replace />} />
      <Route path="/rvpc" element={localStorage.getItem("jss_session") ? <Page title="RV / PC Application" description="Apply for revaluation or photocopy of any I Semester subject." /> : <Navigate to="/login" replace />} />
      <Route path="/rvpc-status" element={localStorage.getItem("jss_session") ? <Page title="RV / PC Application Status" description="Track the status of revaluation and photocopy applications." /> : <Navigate to="/login" replace />} />
      <Route path="/rvpc-result" element={localStorage.getItem("jss_session") ? <Page title="RV / PC Result" description="View processed revaluation and photocopy results." /> : <Navigate to="/login" replace />} />
      <Route path="/convocation" element={localStorage.getItem("jss_session") ? <Page title="Convocation Application" description="Submit a convocation application and track its approval status." /> : <Navigate to="/login" replace />} />
      <Route path="/change-password" element={localStorage.getItem("jss_session") ? <Page title="Change Password" description="Update your student portal password securely." /> : <Navigate to="/login" replace />} />
      <Route path="/notifications" element={localStorage.getItem("jss_session") ? <Page title="Notifications" description="Examination registrations, result updates and official university announcements." /> : <Navigate to="/login" replace />} />
      <Route path="/help" element={localStorage.getItem("jss_session") ? <Page title="Help and Support" description="Create a support ticket for examination, result or application-related queries." /> : <Navigate to="/login" replace />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
