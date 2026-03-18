export const styles = {
  app: { 
    width: '100%', 
    maxWidth: '430px', 
    minHeight: '100dvh', 
    margin: '0 auto', 
    backgroundColor: '#fff', 
    color: '#000', 
    fontFamily: '-apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif', 
    display: 'flex', 
    flexDirection: 'column',
    WebkitFontSmoothing: 'antialiased'
  },
  appDark: { backgroundColor: '#000', color: '#fff' },
  
  // Header
  header: { padding: '60px 24px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 },
  headerLeft: { display: 'flex', alignItems: 'center', gap: '14px' },
  title: { fontSize: '13px', fontWeight: '400', letterSpacing: '0.2em', margin: 0 },
  headerBack: { padding: '60px 24px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0, position: 'relative' },
  backBtn: { background: 'none', border: 'none', fontSize: '15px', color: 'inherit', cursor: 'pointer', padding: 0, minWidth: '90px', textAlign: 'left' },
  headerTitle: { fontSize: '15px', fontWeight: '500', position: 'absolute', left: '50%', transform: 'translateX(-50%)' },
  saveBtn: { background: 'none', border: 'none', fontSize: '15px', color: 'inherit', cursor: 'pointer', fontWeight: '500', padding: 0, minWidth: '90px', textAlign: 'right' },
  infoBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '8px', opacity: 0.5, color: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  
  // Content
  content: { flex: 1, padding: '8px 24px 24px', overflowY: 'auto', WebkitOverflowScrolling: 'touch' },
  section: { fontSize: '11px', letterSpacing: '0.08em', color: 'rgba(128,128,128,0.9)', marginBottom: '12px', marginTop: '16px' },
  
  // Config list
  configItem: { width: '100%', padding: '18px 0', background: 'none', border: 'none', borderBottom: '1px solid rgba(128,128,128,0.15)', cursor: 'pointer', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '4px', color: 'inherit' },
  configName: { fontSize: '17px', fontWeight: '400' },
  configMeta: { fontSize: '13px', opacity: 0.5 },
  addBtn: { width: '100%', padding: '18px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '15px', opacity: 0.5, color: 'inherit' },
  empty: { textAlign: 'center', padding: '60px 24px', opacity: 0.4 },
  
  // Detail
  detailContent: { flex: 1, padding: '24px', position: 'relative' },
  ensoBg: { position: 'absolute', top: '25%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' },
  configTitle: { fontSize: '26px', fontWeight: '300', marginBottom: '32px', marginTop: '24px' },
  detailRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid rgba(128,128,128,0.1)' },
  detailLabel: { fontSize: '15px', opacity: 0.5 },
  detailValue: { fontSize: '15px' },
  ablaufLink: { marginTop: '24px', background: 'none', border: 'none', fontSize: '14px', opacity: 0.6, cursor: 'pointer', padding: 0, textAlign: 'left', color: 'inherit' },
  totalTime: { marginTop: '16px', fontSize: '13px', opacity: 0.4 },
  
  // Buttons
  actionArea: { padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px', flexShrink: 0 },
  primaryBtn: { width: '100%', padding: '18px', backgroundColor: '#000', color: '#fff', border: 'none', fontSize: '15px', cursor: 'pointer', borderRadius: '2px' },
  secondaryBtn: { width: '100%', padding: '14px', backgroundColor: 'transparent', color: 'inherit', border: '1px solid rgba(128,128,128,0.25)', fontSize: '15px', cursor: 'pointer', borderRadius: '2px' },
  dangerBtn: { width: '100%', padding: '14px', backgroundColor: 'transparent', color: '#c00', border: '1px solid rgba(200,0,0,0.25)', fontSize: '14px', cursor: 'pointer', borderRadius: '2px', marginTop: '24px' },
  
  // Timer
  timerPhase: { padding: '60px 24px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  phaseLabel: { fontSize: '11px', letterSpacing: '0.15em', opacity: 0.6, textTransform: 'uppercase' },
  roundInd: { fontSize: '13px', opacity: 0.4 },
  timerCenter: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  timerDisplay: { display: 'flex', alignItems: 'baseline', zIndex: 1 },
  timerDigits: { fontSize: '88px', fontWeight: '200', fontVariantNumeric: 'tabular-nums' },
  timerSep: { fontSize: '64px', fontWeight: '200', opacity: 0.4, margin: '0 2px' },
  timerControls: { padding: '24px', display: 'flex', gap: '12px' },
  ctrlBtn: { flex: 1, padding: '16px', backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', fontSize: '15px', cursor: 'pointer', borderRadius: '2px' },
  ctrlStop: { flex: 1, padding: '16px', backgroundColor: 'transparent', color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.15)', fontSize: '15px', cursor: 'pointer', borderRadius: '2px' },
  
  // Form inputs
  inputGroup: { marginBottom: '24px' },
  inputLabel: { display: 'block', fontSize: '11px', letterSpacing: '0.08em', opacity: 0.5, marginBottom: '12px' },
  textInput: { width: '100%', padding: '12px 0', fontSize: '17px', border: 'none', borderBottom: '1px solid rgba(128,128,128,0.25)', outline: 'none', backgroundColor: 'transparent', boxSizing: 'border-box', color: 'inherit' },
  inputRow: { display: 'flex', gap: '20px', marginBottom: '16px' },
  inputHalf: { flex: 1 },
  inputLabelSm: { display: 'block', fontSize: '11px', opacity: 0.5, marginBottom: '8px' },
  stepper: { display: 'flex', alignItems: 'center', gap: '10px' },
  stepBtn: { width: '36px', height: '36px', border: '1px solid rgba(128,128,128,0.25)', backgroundColor: 'transparent', fontSize: '18px', cursor: 'pointer', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'inherit' },
  stepVal: { fontSize: '17px', fontWeight: '400', minWidth: '28px', textAlign: 'center' },
  
  // Sound picker
  soundPicker: { width: '100%', padding: '14px 16px', backgroundColor: 'rgba(128,128,128,0.06)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', borderRadius: '2px', textAlign: 'left', color: 'inherit', marginTop: '8px' },
  soundIcon: { fontSize: '11px', opacity: 0.4 },
  soundArrow: { marginLeft: 'auto', opacity: 0.3, fontSize: '14px', flexShrink: 0 },
  
  // Info sections
  infoSection: { marginBottom: '32px' },
  infoTitle: { fontSize: '11px', letterSpacing: '0.08em', opacity: 0.5, marginBottom: '12px' },
  infoText: { fontSize: '14px', lineHeight: 1.6, opacity: 0.7, margin: 0 },
  infoRow: { display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(128,128,128,0.1)' },
  infoLabel: { fontSize: '14px', opacity: 0.5 },
  infoValue: { fontSize: '14px' },
  infoLink: { fontSize: '14px', color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '2px' },
  navItem: { width: '100%', padding: '16px 0', background: 'none', border: 'none', borderBottom: '1px solid rgba(128,128,128,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '15px', color: 'inherit', textAlign: 'left' },
  
  // Language selector
  langSelector: { display: 'flex', gap: '12px' },
  langBtn: { padding: '8px 16px', border: '1px solid rgba(128,128,128,0.25)', backgroundColor: 'transparent', fontSize: '14px', cursor: 'pointer', borderRadius: '2px', color: 'inherit' },
  langBtnActive: { backgroundColor: '#000', color: '#fff', borderColor: '#000' },
  
  // Ritual steps
  ritualStep: { display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '8px 0' },
  ritualIcon: { fontSize: '12px', width: '20px', textAlign: 'center', opacity: 0.6, marginTop: '2px' },
  ritualBlock: { display: 'flex', flexDirection: 'column' },
  ritualLabel: { fontSize: '14px', fontWeight: '500' },
  ritualDesc: { fontSize: '12px', opacity: 0.5 },
  ritualPause: { fontSize: '11px', opacity: 0.35, paddingLeft: '32px', fontStyle: 'italic' },
  
  // Ablauf
  ablaufRound: { marginBottom: '24px' },
  ablaufHeader: { fontSize: '11px', letterSpacing: '0.08em', opacity: 0.4, marginBottom: '12px' },
  ablaufStep: { display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '6px 0' },
  ablaufIcon: { fontSize: '11px', width: '20px', textAlign: 'center', opacity: 0.5, marginTop: '2px' },
  ablaufContent: { display: 'flex', flexDirection: 'column' },
  ablaufLabel: { fontSize: '14px' },
  ablaufTime: { fontSize: '12px', opacity: 0.45 },
  ablaufDur: { fontSize: '11px', opacity: 0.3, padding: '8px 0 8px 32px', borderLeft: '1px solid rgba(128,128,128,0.15)', marginLeft: '9px' },
  
  // Complete
  complete: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px' },
  completeText: { fontSize: '13px', letterSpacing: '0.15em', opacity: 0.6, marginTop: '24px' },
  
  // Sound items
  fileInput: { display: 'none' },
  soundItem: { width: '100%', padding: '14px 0', background: 'none', border: 'none', borderBottom: '1px solid rgba(128,128,128,0.1)', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '15px', textAlign: 'left', color: 'inherit' },
  soundItemName: { flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 },
  soundPlayBtn: { background: 'transparent', border: '1px solid rgba(128,128,128,0.25)', borderRadius: '2px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'inherit', opacity: 0.6, flexShrink: 0 },
  soundDeleteBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#c00', fontSize: '13px', padding: '8px', opacity: 0.7, flexShrink: 0 },
  soundOpt: { width: '100%', padding: '14px 0', background: 'none', border: 'none', borderBottom: '1px solid rgba(128,128,128,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '15px', textAlign: 'left', color: 'inherit' },
  soundOptName: { flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 },
  soundOptCheck: { fontSize: '14px', opacity: 0.8, flexShrink: 0 },
  addSoundBtn: { width: '100%', padding: '14px 0', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', opacity: 0.5, color: 'inherit' },
  soundNote: { fontSize: '11px', opacity: 0.35, marginTop: '8px' },
};
