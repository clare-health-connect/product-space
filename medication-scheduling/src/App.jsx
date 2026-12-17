import { useEffect, useMemo, useState } from 'react'
import './App.css'

const routes = [
  { code: 'AP', name: 'Apply Externally', friendly: 'Applied to the outside of the body.', examples: '', terms: 'external, apply, skin' },
  { code: 'B', name: 'Buccal', friendly: 'Placed between the cheek and gum, where it can dissolve or be absorbed.', examples: '', terms: 'cheek, gum, mouth' },
  { code: 'DT', name: 'Dental', friendly: 'Applied to the teeth or gums.', examples: '', terms: 'teeth, gums' },
  { code: 'GTT', name: 'Gastrostomy Tube', friendly: 'Given through a tube that enters the stomach through the abdomen.', examples: 'PEG, RIG or balloon gastrostomy tube.', terms: 'peg, rig, gastrostomy, stomach tube, feeding tube' },
  { code: 'GU', name: 'GU Irrigant', friendly: 'Liquid used to wash or rinse the bladder or urinary tract.', examples: '', terms: 'bladder, urinary, rinse, wash' },
  { code: 'IH', name: 'Inhalation', friendly: 'Breathed in through the mouth or nose.', examples: '', terms: 'breathe, inhaler, inhaled' },
  { code: 'IA', name: 'Intra-arterial', friendly: 'Injected directly into an artery.', examples: '', terms: 'artery, arterial' },
  { code: 'IC', name: 'Intracardiac', friendly: 'Injected directly into the heart.', examples: '', terms: 'heart' },
  { code: 'ID', name: 'Intradermal', friendly: 'Injected into the skin.', examples: '', terms: 'within skin, skin injection' },
  { code: 'IM', name: 'Intramuscular', friendly: 'Injected into a muscle.', examples: '', terms: 'muscle injection' },
  { code: 'IN', name: 'Intranasal', friendly: 'Given into the nose.', examples: '', terms: 'nose, nasal, nostril' },
  { code: 'IO', name: 'Intraocular', friendly: 'Administered inside the eye.', examples: '', terms: 'inside eye, eye' },
  { code: 'IP', name: 'Intraperitoneal', friendly: 'Injected into the space inside the abdomen.', examples: '', terms: 'abdominal cavity, peritoneal' },
  { code: 'IS', name: 'Intrasynovial', friendly: 'Injected into the lining or fluid space of a joint.', examples: '', terms: 'joint, synovial' },
  { code: 'IT', name: 'Intrathecal', friendly: 'Given into the fluid surrounding the brain and spinal cord.', examples: '', terms: 'spinal, cerebrospinal fluid' },
  { code: 'IV', name: 'Intravenous', friendly: 'Injected or infused directly into a vein.', examples: '', terms: 'vein, infusion, drip' },
  { code: 'NS', name: 'Nasal', friendly: 'Given into the nose, usually as drops or a spray.', examples: 'Nasal drops or sprays.', terms: 'nose drops, nasal spray' },
  { code: 'NG', name: 'Nasogastric', friendly: 'Given through a tube passed through the nose into the stomach.', examples: '', terms: 'ng tube, nose tube, stomach tube' },
  { code: 'OP', name: 'Ophthalmic', friendly: 'Applied to the eye, usually as drops or ointment.', examples: 'Eye drops or ointments.', terms: 'eye drops, eye ointment, eyes' },
  { code: 'PO', name: 'Oral', friendly: 'Swallowed by mouth.', examples: 'Tablets, capsules or oral liquids.', terms: 'by mouth, swallowed, mouth, oral' },
  { code: 'OT', name: 'Otic', friendly: 'Applied into the ear, usually as drops.', examples: 'Ear drops.', terms: 'ear drops, ear' },
  { code: 'PR', name: 'Rectal', friendly: 'Given into the rectum (back passage).', examples: '', terms: 'back passage, rectum' },
  { code: 'SC', name: 'Subcutaneous', friendly: 'Injected beneath the skin.', examples: '', terms: 'under skin, subcut, subcutaneous injection' },
  { code: 'SL', name: 'Sublingual', friendly: 'Placed underneath the tongue to dissolve or be absorbed.', examples: '', terms: 'under tongue, beneath tongue' },
  { code: 'TP', name: 'Topical', friendly: 'Applied directly to the skin or another body surface.', examples: '', terms: 'skin, cream, ointment, gel' },
  { code: 'TD', name: 'Transdermal', friendly: 'Absorbed through the skin, usually from a medicated patch.', examples: 'Medicated patches.', terms: 'patch, skin patch' },
  { code: 'TL', name: 'Translingual', friendly: 'Sprayed or applied onto the tongue.', examples: '', terms: 'onto tongue, tongue spray' },
  { code: 'UR', name: 'Urethral', friendly: 'Given into the urethra.', examples: '', terms: 'urethra' },
  { code: 'VG', name: 'Vaginal', friendly: 'Inserted or applied into the vagina.', examples: '', terms: 'vagina' },
]

const initialEntries = [
  { id: 1, group: 'Review Required', time: '17:00', name: 'Acetic acid dilute', form: 'Drops', route: 'PO', instructions: 'Testing on an iPad', dose: '35 mg', status: 'Review required', flag: '', outcome: null },
  { id: 12, group: 'Needs Recording', time: '07:30', name: 'Lansoprazole', form: 'Capsule', route: 'PO', instructions: 'Record the administration outcome', dose: '30 mg', status: 'Overdue', flag: '', outcome: null },
  { id: 13, group: 'Needs Recording', time: '07:45', name: 'Furosemide', form: 'Tablet', route: 'PO', instructions: '', dose: '20 mg', status: 'Late', flag: '', outcome: null },
  { id: 2, group: 'Upcoming', time: '08:00', name: 'Amitriptyline', form: 'Solution', route: 'GTT', instructions: 'To be given via PEG tube', dose: '100 ml', status: 'Scheduled', flag: '', outcome: null },
  { id: 3, group: 'Upcoming', time: '09:00', name: 'Sertraline', form: 'Tablet', route: 'PO', instructions: 'Testing medication details change history', dose: '50 mg', status: 'Scheduled', flag: '', outcome: null },
  { id: 4, group: 'Upcoming', time: '10:15', name: 'Retinol', form: 'Capsule', route: 'PO', instructions: '', dose: '45 mg', status: 'Scheduled', flag: '', outcome: null },
  { id: 5, group: 'Upcoming', time: '11:00', name: 'Salbutamol', form: 'Inhaler', route: 'IH', instructions: 'Use spacer as documented in the care plan', dose: '2 puffs', status: 'Due Soon', flag: '', outcome: null },
  { id: 6, group: 'Upcoming', time: '12:00', name: 'Xailin eye drops', form: 'Eye drops', route: 'OP', instructions: 'Right eye', dose: '1 drop', status: 'Scheduled', flag: '', outcome: null },
  { id: 7, group: 'Upcoming', time: '14:23', name: 'Diazepam', form: 'Capsule', route: 'PO', instructions: 'Testing variable doses', dose: '500 mg', status: 'Scheduled', flag: 'HDAT', outcome: null },
  { id: 8, group: 'Upcoming', time: '15:30', name: 'Retinol', form: 'Capsule', route: 'PO', instructions: '', dose: '45 mg', status: 'Scheduled', flag: '', outcome: null },
  { id: 14, group: 'Upcoming', time: '13:00', name: 'Example ear drops', form: 'Ear drops', route: 'OT', instructions: 'Demonstration: left ear', dose: '2 drops', status: 'Scheduled', flag: '', outcome: null },
  { id: 15, group: 'Upcoming', time: '13:30', name: 'Example nasal spray', form: 'Nasal spray', route: 'IN', instructions: 'Demonstration: one spray each nostril', dose: '1 spray', status: 'Scheduled', flag: '', outcome: null },
  { id: 16, group: 'Upcoming', time: '16:15', name: 'Example injection', form: 'Injection', route: 'SC', instructions: 'Illustrative subcutaneous route example', dose: '1 dose', status: 'Scheduled', flag: '', outcome: null },
  { id: 17, group: 'Upcoming', time: '18:00', name: 'Example medicated patch', form: 'Patch', route: 'TD', instructions: 'Demonstration: patch application site recorded separately', dose: '1 patch', status: 'Scheduled', flag: '', outcome: null },
  { id: 9, group: 'Administration Times Not Set', time: 'Not set', name: 'Emollient cream', form: 'Cream', route: 'TP', instructions: 'Apply as prescribed', dose: 'As directed', status: 'No time set', flag: '', outcome: null },
  { id: 10, group: 'As Needed (PRN)', time: 'As needed', name: 'Iron', form: 'Capsule', route: 'PO', instructions: 'No more than twice a day - ideally with food', dose: '10 g', status: 'As needed', flag: '', outcome: null },
  { id: 11, group: 'As Needed (PRN)', time: 'As needed', name: 'Paracetamol', form: 'Tablet', route: 'PO', instructions: 'This is a special instruction', dose: '500 mg', status: 'As needed', flag: '', outcome: null },
]

const seedHistory = [
  { id: 101, date: '16/12/2026', time: '08:03', name: 'Amitriptyline', form: 'Solution', route: 'GTT', scheduledDose: '100 ml', actualDose: '100 ml', outcome: 'Administered', detail: '100 ml administered', by: 'Clare Manager', flag: '', legacy: false },
  { id: 102, date: '16/12/2026', time: '09:12', name: 'Sertraline', form: 'Tablet', route: 'PO', scheduledDose: '50 mg', actualDose: '', outcome: 'Declined', detail: 'Service User declined', by: 'Megan Lewis', flag: '', legacy: false },
  { id: 103, date: '16/12/2026', time: '10:21', name: 'Salbutamol', form: 'Inhaler', route: 'IH', scheduledDose: '2 puffs', actualDose: '1 puff', outcome: 'Administered', detail: '1 puff administered', by: 'Clare Manager', flag: '', legacy: false },
  { id: 104, date: '15/12/2026', time: '14:35', name: 'Diazepam', form: 'Capsule', route: 'PO', scheduledDose: '500 mg', actualDose: '', outcome: 'Missed', detail: 'Service User was not available', by: 'Megan Lewis', flag: 'HDAT', legacy: false },
  { id: 105, date: '15/12/2026', time: '18:06', name: 'Paracetamol', form: 'Tablet', route: 'PO', scheduledDose: '500 mg', actualDose: '', outcome: 'Not Given', detail: 'Not clinically appropriate at the time', by: 'Clare Manager', flag: '', legacy: false },
  { id: 106, date: '14/12/2026', time: '08:10', name: 'Retinol', form: 'Capsule', route: 'PO', scheduledDose: '45 mg', actualDose: '45 mg', outcome: 'Administered', detail: '45 mg administered', by: 'Megan Lewis', flag: '', legacy: false },
  { id: 107, date: '13/12/2026', time: '09:02', name: 'Medication record', form: 'Not recorded', route: null, scheduledDose: 'Not recorded', actualDose: '', outcome: 'Administered', detail: 'Some details were not captured in this historical record.', by: 'Clare Manager', flag: '', legacy: true },
]

const groups = ['Needs Recording', 'Due & Upcoming', 'Completed', 'Review Required', 'Administration Times Not Set', 'As Needed (PRN)']
const scheduleGroupFor = (entry) => {
  if (entry.status === 'Complete') return 'Completed'
  if (entry.status === 'Overdue' || entry.status === 'Late' || entry.status === 'Due Now') return 'Needs Recording'
  if (entry.status === 'Review required') return 'Review Required'
  if (entry.status === 'No time set') return 'Administration Times Not Set'
  if (entry.status === 'As needed') return 'As Needed (PRN)'
  return 'Due & Upcoming'
}
const timeValue = (time) => /^\d{2}:\d{2}$/.test(time) ? Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) : Number.MAX_SAFE_INTEGER
const statusForScheduledTime = (time, now) => {
  const scheduled = timeValue(time)
  if (scheduled === Number.MAX_SAFE_INTEGER) return 'No time set'
  const current = now.getHours() * 60 + now.getMinutes()
  const minutesAfterDue = current - scheduled
  if (minutesAfterDue >= 60) return 'Late'
  if (minutesAfterDue >= 15) return 'Overdue'
  if (minutesAfterDue >= 0) return 'Due Now'
  if (minutesAfterDue >= -30) return 'Due Soon'
  return 'Scheduled'
}
const outcomeOptions = ['Administered', 'Declined', 'Missed', 'Not Given']
const routeFor = (code) => routes.find((route) => route.code === code)

const formatMedicationName = (name) => name ? name.charAt(0).toUpperCase() + name.slice(1) : ''

function FormIcon({ form, size = 25 }) {
  const value = (form || '').toLowerCase()
  let shape
  if (value.includes('tablet')) shape = <><rect x="4" y="7" width="16" height="10" rx="5" /><path d="M12 7v10" /></>
  else if (value.includes('capsule')) shape = <><rect x="3" y="7" width="18" height="10" rx="5" transform="rotate(-35 12 12)" /><path d="m8 7 8 10" /></>
  else if (value.includes('injection')) shape = <><path d="m7 17 9-9 3 3-9 9H7z" /><path d="m14 7 3-3 4 4-3 3M5 19l-2 2M9 15l-3-3M16 8l-3-3" /></>
  else if (value.includes('drop')) shape = <><path d="M12 3c-2.5 4-6 7.3-6 11a6 6 0 0 0 12 0c0-3.7-3.5-7-6-11Z" /><path d="M9 15a3 3 0 0 0 3 3" /></>
  else if (value.includes('spray')) shape = <><rect x="8" y="9" width="10" height="12" rx="2" /><path d="M11 9V6h5l2 3M16 6h4M20 6l2-2M20 6l2 2" /></>
  else if (value.includes('patch')) shape = <g transform="rotate(-35 12 12)"><rect x="3.5" y="7" width="17" height="10" rx="3" /><rect x="8.5" y="8.5" width="7" height="7" rx="1.5" /><path d="M5.5 9.5v1M5.5 13.5v1M18.5 9.5v1M18.5 13.5v1" /></g>
  else if (value.includes('cream')) shape = <><path d="M8 4h8l-1 4H9zM9 8h6l2 12H7z" /><path d="M10 12h4" /></>
  else if (value.includes('inhaler')) shape = <><path d="M8 4h8v6h3v10H8z" /><path d="M8 10H5v4h3M12 4v-2" /></>
  else shape = <><path d="M8 3h8v4l2 2v12H6V9l2-2z" /><path d="M8 7h8M9 13h6" /></>
  return <svg className="form-icon-svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shape}</svg>
}

function RouteIcon({ code, size = 17 }) {
  const oral = ['B', 'DT', 'PO', 'SL', 'TL'].includes(code)
  const eye = ['IO', 'OP'].includes(code)
  const ear = code === 'OT'
  const nose = ['IN', 'NS'].includes(code)
  const lungs = code === 'IH'
  const tube = ['GTT', 'NG'].includes(code)
  const patch = ['AP', 'TP', 'TD'].includes(code)
  const droplet = ['GU', 'UR', 'VG', 'PR'].includes(code)
  const syringe = ['IA', 'IC', 'ID', 'IM', 'IP', 'IS', 'IT', 'IV', 'SC'].includes(code)
  let paths
  if (oral) paths = <><path d="M2.5 12c2.1-1.2 4.2-3.2 6.5-4.1 1.1-.4 2.1.8 3 1.4 1-.6 2-1.8 3.1-1.4 2.2.9 4.4 2.9 6.4 4.1-2.1 1.8-5.6 5.2-9.5 5.2s-7.4-3.4-9.5-5.2Z" /><path d="M2.5 12c3.2-.3 6.4-.1 9.5 1.2 3.1-1.3 6.3-1.5 9.5-1.2" /></>
  else if (eye) paths = <><path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.5" /></>
  else if (ear) paths = <path d="M18 9a6 6 0 0 0-12 0c0 3 2 4 3 5.5.8 1.1.6 3.5 2.5 3.5 1.4 0 2-1.1 2-2.5 0-1.8 2.5-2.2 2.5-4.5a2.5 2.5 0 0 0-5 0" />
  else if (nose) paths = <path d="M13 3c-1 4-2 7-3.5 10-.8 1.6-.2 3 1.5 3h4a2 2 0 0 1 0 4h-3" />
  else if (lungs) paths = <><path d="M12 4v7" /><path d="M10 9c-2-2-3-1-4 2l-2 6c-.5 2 1 3 3 2 3-1 5-4 5-8" /><path d="M14 9c2-2 3-1 4 2l2 6c.5 2-1 3-3 2-3-1-5-4-5-8" /></>
  else if (tube) paths = <><path d="M8 3v7a4 4 0 0 0 8 0V3" /><path d="M8 6h8M12 14v7" /></>
  else if (patch) paths = <g transform="rotate(-35 12 12)"><rect x="3.5" y="7" width="17" height="10" rx="3" /><rect x="8.5" y="8.5" width="7" height="7" rx="1.5" /><path d="M5.5 9.5v1M5.5 13.5v1M18.5 9.5v1M18.5 13.5v1" /></g>
  else if (droplet) paths = <path d="M12 3c-2.5 4-6 7.3-6 11a6 6 0 0 0 12 0c0-3.7-3.5-7-6-11Z" />
  else if (syringe) paths = <><path d="m5 19 10-10" /><path d="m12 5 7 7M14 3l7 7M3 21l4-4M8 16l-4-4" /><path d="m10 7 7 7" /></>
  else paths = <><circle cx="12" cy="12" r="8" /><path d="M12 8v8M8 12h8" /></>
  return <svg className="route-icon-svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
}

function App() {
  const [activeView, setActiveView] = useState('schedule')
  const [entries, setEntries] = useState(initialEntries)
  const [currentTime, setCurrentTime] = useState(() => new Date())
  useEffect(() => {
    const clock = setInterval(() => setCurrentTime(new Date()), 30000)
    return () => clearInterval(clock)
  }, [])
  const scheduleEntries = useMemo(() => entries.map((entry) => {
    if (entry.outcome || entry.status === 'Complete') return { ...entry, status: 'Complete' }
    if (entry.status === 'Review required' || entry.status === 'As needed' || entry.status === 'No time set') return entry
    return { ...entry, status: statusForScheduledTime(entry.time, currentTime) }
  }), [entries, currentTime])
  const [history, setHistory] = useState(seedHistory)
  const [routeQuery, setRouteQuery] = useState('')
  const [selectedRoute, setSelectedRoute] = useState('PO')
  const [routeTargetId, setRouteTargetId] = useState(null)
  const [routeModalOpen, setRouteModalOpen] = useState(false)
  const [recording, setRecording] = useState(null)
  const [outcome, setOutcome] = useState('Administered')
  const [actualDose, setActualDose] = useState('')
  const [reason, setReason] = useState('')
  const [recordTime, setRecordTime] = useState('08:15')
  const [historyFilter, setHistoryFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [showMedicationEditor, setShowMedicationEditor] = useState(false)
  const [newMedicationName, setNewMedicationName] = useState('')
  const [newMedicationForm, setNewMedicationForm] = useState('Tablet')
  const [newMedicationDose, setNewMedicationDose] = useState('')
  const [newMedicationRoute, setNewMedicationRoute] = useState('PO')
  const [routeSearchContext, setRouteSearchContext] = useState('library')

  const filteredRoutes = useMemo(() => {
    const q = routeQuery.trim().toLowerCase()
    if (!q) return routes
    return routes.filter((route) => (route.code + ' ' + route.name + ' ' + route.friendly + ' ' + route.examples + ' ' + route.terms).toLowerCase().includes(q))
  }, [routeQuery])

  const filteredHistory = useMemo(() => history.filter((item) => {
    const matchesOutcome = historyFilter === 'All' || item.outcome === historyFilter
    const haystack = [item.name, item.by, item.detail, item.route || ''].join(' ').toLowerCase()
    return matchesOutcome && haystack.includes(search.toLowerCase())
  }), [history, historyFilter, search])

  const openRecord = (entry) => {
    setRecording(entry)
    setOutcome('Administered')
    setActualDose(entry.dose)
    setReason('')
    setRecordTime(entry.time === 'As needed' || entry.time === 'Not set' ? '08:15' : entry.time)
  }

  const saveRecord = () => {
    if (!recording) return
    const route = routeFor(recording.route)
    const detail = outcome === 'Administered' ? (actualDose.trim() || 'Actual dosage not entered') + ' administered' : reason.trim()
    const record = {
      id: Date.now(),
      date: '17/12/2026',
      time: recordTime,
      name: recording.name,
      form: recording.form,
      route: recording.route,
      scheduledDose: recording.dose,
      actualDose: outcome === 'Administered' ? actualDose.trim() : '',
      outcome,
      detail,
      by: 'Clare Manager',
      flag: recording.flag,
      legacy: false,
    }
    setHistory((current) => [record, ...current])
    setEntries((current) => current.map((entry) => entry.id === recording.id ? { ...entry, status: 'Complete', outcome: { date: record.date, time: record.time, by: record.by, result: record.outcome, detail: record.detail, actualDose: record.actualDose, routeName: route?.name } } : entry))
    setRecording(null)
  }

  const addMedication = () => {
    if (!newMedicationName.trim()) return
    const med = { id: Date.now(), group: 'Due & Upcoming', time: '16:00', name: newMedicationName.trim(), form: newMedicationForm, route: newMedicationRoute, instructions: 'New demonstration medication', dose: newMedicationDose || 'As prescribed', status: 'Scheduled', flag: '', outcome: null }
    setEntries((current) => [...current, med])
    setNewMedicationName('')
    setNewMedicationDose('')
    setShowMedicationEditor(false)
  }

  const counts = {
    complete: scheduleEntries.filter((entry) => entry.status === 'Complete').length,
    outstanding: scheduleEntries.filter((entry) => entry.status !== 'Complete' && entry.status !== 'As needed' && entry.status !== 'No time set').length,
    prn: scheduleEntries.filter((entry) => entry.status === 'As needed').length,
  }

  return (
    <div className="app-shell">
      <aside className="app-rail">
        <div className="rail-logo">HC</div>
        <div className="rail-org">RL</div>
        <nav aria-label="Main navigation" className="rail-navigation">
          <button title="Dashboard">⌂</button><button className="active" title="Service Users">♙</button><button title="Records">▤</button><button title="Medication">▣</button><button title="Reports">▥</button>
        </nav>
        <div className="rail-bottom">CM</div>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs"><span>Rose Lodge</span><b>›</b><span>Home</span><b>›</b><span>Service Users</span><b>›</b><span>Emily Carter</span><b>›</b><strong>Medication</strong></div>
          <div className="topbar-user"><span className="version">v5.6.0</span><span className="avatar">CM</span><span>Clare Manager</span><small>Manager</small></div>
        </header>
        <div className="context-bar"><span className="app-grid">▦</span><button>Dashboard</button><button>Profile</button><button>Records⌄</button><button>Monitoring⌄</button><span className="context-spacer" /><span className="service-user-name">Emily Carter</span></div>
        <div className="page-container">
          <div className="page-heading">
            <div><h1>Medication Management</h1><p>View and manage Emily Carter's medication and administration records.</p></div>
            <div className="heading-actions"><button className="button secondary" onClick={() => setShowMedicationEditor(true)}>＋ Add medication</button><span className="prototype-tag">Interactive prototype</span></div>
          </div>
          <nav className="view-tabs" aria-label="Medication sections">
            <button className={activeView === 'medications' ? 'selected' : ''} onClick={() => setActiveView('medications')}>Current Medications</button>
            <button className={activeView === 'schedule' ? 'selected' : ''} onClick={() => setActiveView('schedule')}>Daily Medication Schedule</button>
            <button className={activeView === 'history' ? 'selected' : ''} onClick={() => setActiveView('history')}>Medication Administration Record</button>
            <button className={activeView === 'routes' ? 'selected' : ''} onClick={() => setActiveView('routes')}>Routes of Administration <span className="tab-count">29</span></button>
          </nav>

          {activeView === 'schedule' && <section className="schedule-view">
            <div className="section-heading"><div><h2>Daily Medication Schedule</h2><p>Medication due today and the outcome of each administration attempt.</p></div><div className="date-controls"><button aria-label="Previous day">‹</button><button className="date-pill">Today, Thu, 17 Dec 2026 ▦</button><button aria-label="Next day">›</button></div></div>
            <div className="summary-strip">
              <div><span className="summary-label">SCHEDULE ENTRIES</span><strong>{scheduleEntries.length}</strong></div><div><span className="summary-label">COMPLETED</span><strong>{counts.complete}</strong></div><div><span className="summary-label">NEEDS ATTENTION</span><strong>{counts.outstanding}</strong></div><div><span className="summary-label">PRN MEDICATIONS</span><strong>{counts.prn}</strong></div>
            </div>
            <div className="schedule-table">
              <div className="table-header"><span>Due time</span><span>Medication</span><span>Route of administration</span><span>Special instructions</span><span>Status</span><span>Administration</span></div>
              {groups.map((group) => {
                const items = scheduleEntries.filter((entry) => scheduleGroupFor(entry) === group).sort((a, b) => timeValue(a.time) - timeValue(b.time) || a.id - b.id)
                return <div className="schedule-group" key={group}>
                  <div className="group-heading"><span className={'group-dot ' + (group === 'Review Required' ? 'orange' : group === 'Needs Recording' ? 'red' : group === 'As Needed (PRN)' ? 'purple' : 'blue')} /><strong>{group}</strong><span className="group-count">{items.length}</span></div>
                  {items.map((entry) => {
                    const route = routeFor(entry.route)
                    return <article className={'schedule-row ' + (entry.status === 'Complete' ? 'is-complete' : '')} key={entry.id}>
                      <div className="due-time"><strong>{entry.time}</strong>{entry.status === 'Due Soon' && <small>Due soon</small>}</div>
                      <div className="medication-cell"><div className="med-name-line"><FormIcon form={entry.form} size={25} /><div className="medication-name-copy"><div className="med-name">{formatMedicationName(entry.name)}</div><div className="med-meta">{entry.dose} <span>·</span> {entry.form}</div></div></div>{entry.flag && <span className="flag">⚑ {entry.flag}</span>}</div>
                      <div className="route-cell">{route ? <><RouteIcon code={route.code} size={32} /><div className="route-copy"><div className="route-cell-title"><strong>{route.name}</strong><small>{route.code}</small></div><div className="route-explainer">{route.friendly}</div></div></> : <span className="no-instructions">Route not recorded</span>}</div>
                      <div className="instructions-cell">{entry.instructions || <span className="no-instructions">—</span>}</div>
                      <div><span className={'status-pill ' + (entry.status === 'Complete' ? 'complete' : entry.status === 'Review required' ? 'review' : entry.status === 'Due Soon' ? 'due-soon' : entry.status === 'As needed' ? 'prn' : entry.status.toLowerCase().replaceAll(' ', '-'))}>{entry.status === 'Complete' ? 'Complete' : entry.status}</span></div>
                      <div className="administration-cell">{entry.outcome ? <><div className="admin-top"><span className={'outcome-pill ' + entry.outcome.result.toLowerCase().replace(' ', '-')}>{entry.outcome.result}</span><strong>{entry.outcome.date} · {entry.outcome.time}</strong></div><div className="admin-by">Recorded by {entry.outcome.by}</div><div className="admin-detail"><b>Details:</b> {entry.outcome.detail}</div></> : <button className="record-button" onClick={() => openRecord(entry)} disabled={entry.status === 'Review required'}>{entry.status === 'Review required' ? 'Review required' : '＋ Record'}</button>}</div>
                    </article>
                  })}
                  {items.length === 0 && <div className="empty-group">No entries in this section.</div>}
                </div>
              })}
            </div>
            <p className="schedule-note">Administration details are shown directly alongside completed entries. Demonstration data only — not for clinical use.</p>
          </section>}

          {activeView === 'history' && <section className="history-view">
            <div className="section-heading"><div><h2>Medication Administration Record</h2><p>Historical record of medication administration events and attempts.</p></div><div className="date-controls"><button className="date-pill">Last 7 days ▾</button></div></div>
            <div className="history-toolbar"><div className="search-field">⌕ <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search medication, staff member or details" /></div><select value={historyFilter} onChange={(event) => setHistoryFilter(event.target.value)}><option>All</option>{outcomeOptions.map((item) => <option key={item}>{item}</option>)}</select></div>
            <div className="history-table"><div className="history-header"><span>Date / time</span><span>Medication and route</span><span>Scheduled dose</span><span>Outcome and details</span><span>Recorded by</span></div>
              {filteredHistory.map((item) => { const route = routeFor(item.route); return <article className="history-row" key={item.id}><div><strong>{item.date}</strong><small>{item.time}</small></div><div><strong>{formatMedicationName(item.name)}</strong><small>{item.form} · {route ? <><RouteIcon code={route.code} /> {route.name} ({route.code})</> : 'Route not recorded'}</small>{item.flag && <span className="flag">{item.flag}</span>}</div><div>{item.scheduledDose}</div><div><span className={'outcome-pill ' + item.outcome.toLowerCase().replace(' ', '-')}>{item.outcome}</span><small>{item.detail || 'No additional detail recorded'}</small>{item.outcome === 'Administered' && item.actualDose && <small>Actual administered: <b>{item.actualDose}</b></small>}</div><div>{item.by}{item.legacy && <small className="legacy-note">Earlier record · limited detail available</small>}</div></article>})}
              {filteredHistory.length === 0 && <div className="empty-state">No matching administration records.</div>}
            </div>
          </section>}

          {activeView === 'medications' && <section className="medications-view">
            <div className="section-heading"><div><h2>Current Medications</h2><p>Medication details and the route selected for each prescription.</p></div><button className="button primary" onClick={() => setShowMedicationEditor(true)}>＋ Add medication</button></div>
            <div className="medication-grid">{entries.map((entry) => { const route = routeFor(entry.route); return <article className="current-med-card" key={entry.id}><div className="current-med-top"><div><strong>{formatMedicationName(entry.name)}</strong><small>{entry.form} · {entry.dose}</small></div>{entry.flag && <span className="flag">{entry.flag}</span>}</div><div className="current-route"><span className="route-icon large"><RouteIcon code={entry.route} /></span><div><strong>{route?.name || 'Route not recorded'} {route && <small>({route.code})</small>}</strong><span>{route?.friendly || 'No route information available.'}</span></div></div><div className="current-instructions">{entry.instructions || 'No special instructions recorded'}</div><button className="text-button" onClick={() => { setSelectedRoute(entry.route); setRouteTargetId(entry.id); setRouteSearchContext('medication'); setRouteQuery(''); setRouteModalOpen(true) }}>Change route (prototype)</button></article>})}</div>
          </section>}

          {activeView === 'routes' && <section className="routes-view">
            <div className="section-heading"><div><h2>Routes of Administration</h2><p>Browse the 29 route codes with plain-English explanations and examples where available.</p></div><span className="route-total">29 routes</span></div>
            <div className="route-search">⌕ <input value={routeQuery} onChange={(event) => setRouteQuery(event.target.value)} placeholder="Search by route, code or familiar term (e.g. PEG, eye drops, patch)" /></div>
            <div className="route-grid">{filteredRoutes.map((route) => <article className="route-card" key={route.code}><div className="route-card-head"><span className="route-icon large"><RouteIcon code={route.code} /></span><span className="route-code">{route.code}</span></div><h3>{route.name}</h3><p>{route.friendly}</p>{route.examples && <div className="route-example"><b>Examples</b><span>{route.examples}</span></div>}<button className="text-button" onClick={() => { setSelectedRoute(route.code); setRouteSearchContext('library'); setRouteModalOpen(true) }}>View route details</button></article>)}</div>
            {filteredRoutes.length === 0 && <div className="empty-state">No routes match that search. Try a clinical name, code or familiar term.</div>}
            <p className="schedule-note">Draft explanations and examples for UX discovery. Clinical terminology and content require appropriate validation before production use.</p>
          </section>}
          <footer className="prototype-footer"><span>Health Connect · Electronic Care Record</span><span>Fictional demonstration data · Not for clinical use</span></footer>
        </div>
      </main>

      {recording && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setRecording(null) }}><section className="modal record-modal" role="dialog" aria-modal="true" aria-labelledby="record-title"><div className="modal-header"><div><span className="eyebrow">MEDICATION ADMINISTRATION</span><h2 id="record-title">Record administration</h2><p>{recording.name} · {recording.form} · {routeFor(recording.route)?.name} ({recording.route})</p></div><button className="icon-close" onClick={() => setRecording(null)} aria-label="Close">×</button></div><div className="record-context"><div><small>Scheduled dose</small><strong>{recording.dose}</strong></div><div><small>Due time</small><strong>{recording.time}</strong></div><div><small>Route</small><strong>{routeFor(recording.route)?.name}</strong></div></div><label className="field-label">Date and time of administration / attempt<input type="time" value={recordTime} onChange={(event) => setRecordTime(event.target.value)} /></label><label className="field-label">Outcome<select value={outcome} onChange={(event) => setOutcome(event.target.value)}>{outcomeOptions.map((item) => <option key={item}>{item}</option>)}</select></label>{outcome === 'Administered' ? <label className="field-label">Actual dosage administered<input value={actualDose} onChange={(event) => setActualDose(event.target.value)} placeholder="Enter actual dose administered" /></label> : <label className="field-label">Reason <textarea value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Record the reason for this outcome" rows="3" /></label>}<div className="recorded-by"><span className="avatar">CM</span><span><small>Recorded by</small><strong>Clare Manager</strong></span></div><div className="modal-actions"><button className="button secondary" onClick={() => setRecording(null)}>Cancel</button><button className="button primary" onClick={saveRecord} disabled={(outcome === 'Administered' && !actualDose.trim()) || (outcome !== 'Administered' && !reason.trim())}>Save administration record</button></div><p className="modal-footnote">Prototype interaction only. Saving updates the schedule and historical record using demonstration data.</p></section></div>}

      {routeModalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setRouteModalOpen(false) }}><section className="modal route-modal" role="dialog" aria-modal="true" aria-labelledby="route-title"><div className="modal-header"><div><span className="eyebrow">ROUTE OF ADMINISTRATION</span><h2 id="route-title">{routeSearchContext === 'library' ? 'Route details' : 'Select a route'}</h2><p>Clinical name, code and plain-English explanation.</p></div><button className="icon-close" onClick={() => setRouteModalOpen(false)} aria-label="Close">×</button></div><div className="route-search">⌕ <input autoFocus value={routeQuery} onChange={(event) => setRouteQuery(event.target.value)} placeholder="Search routes, codes or familiar terms" /></div><div className="route-picker-list">{filteredRoutes.map((route) => <button className={'route-option ' + (selectedRoute === route.code ? 'chosen' : '')} key={route.code} onClick={() => { setSelectedRoute(route.code); if (routeSearchContext === 'medication') { setEntries((current) => current.map((entry) => entry.id === routeTargetId ? { ...entry, route: route.code } : entry)); setRouteModalOpen(false) } else if (routeSearchContext === 'new-medication') { setNewMedicationRoute(route.code); setRouteModalOpen(false) } }}><span className="route-icon large"><RouteIcon code={route.code} /></span><span className="route-option-copy"><strong>{route.name} <small>{route.code}</small></strong><span>{route.friendly}</span>{route.examples && <em>Examples: {route.examples}</em>}</span>{selectedRoute === route.code && <span className="selected-mark">✓</span>}</button>)}</div><div className="modal-actions"><button className="button secondary" onClick={() => setRouteModalOpen(false)}>Close</button>{routeSearchContext === 'medication' && <button className="button primary" onClick={() => { setEntries((current) => current.map((entry) => entry.id === routeTargetId ? { ...entry, route: selectedRoute } : entry)); setRouteModalOpen(false) }}>Use selected route</button>}</div><p className="modal-footnote">Draft UX terminology. Clinical validation required before production use.</p></section></div>}

      {showMedicationEditor && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowMedicationEditor(false) }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="medication-title"><div className="modal-header"><div><span className="eyebrow">CURRENT MEDICATIONS</span><h2 id="medication-title">Add demonstration medication</h2><p>Enter basic details and select a route of administration.</p></div><button className="icon-close" onClick={() => setShowMedicationEditor(false)} aria-label="Close">×</button></div><label className="field-label">Medication name<input value={newMedicationName} onChange={(event) => setNewMedicationName(event.target.value)} placeholder="e.g. Example medication" /></label><div className="form-two"><label className="field-label">Form<select value={newMedicationForm} onChange={(event) => setNewMedicationForm(event.target.value)}><option>Tablet</option><option>Capsule</option><option>Solution</option><option>Eye drops</option><option>Inhaler</option><option>Cream</option><option>Patch</option></select></label><label className="field-label">Scheduled dose<input value={newMedicationDose} onChange={(event) => setNewMedicationDose(event.target.value)} placeholder="e.g. 1 tablet" /></label></div><div className="field-label">Route of Administration<button className="route-select-trigger" onClick={() => { setRouteSearchContext('new-medication'); setRouteQuery(''); setRouteModalOpen(true) }}><span><RouteIcon code={newMedicationRoute} /> {routeFor(newMedicationRoute)?.name} ({newMedicationRoute})</span><span>Change route ›</span></button></div><div className="modal-actions"><button className="button secondary" onClick={() => setShowMedicationEditor(false)}>Cancel</button><button className="button primary" onClick={addMedication} disabled={!newMedicationName.trim()}>Add to prototype</button></div><p className="modal-footnote">This adds a fictional medication to the local prototype state only.</p></section></div>}
    </div>
  )
}

export default App
