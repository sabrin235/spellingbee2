const MIN_COMPETITION_PARTICIPANTS = 2;
const demoParticipants = [
  { id: "WW-101", name: "Mina Lopez", grade: "1", color: "coral" },
  { id: "WW-202", name: "Theo Park", grade: "2", color: "blue" },
  { id: "WW-303", name: "Zara Shah", grade: "3", color: "purple" },
  { id: "WW-404", name: "Liam Reed", grade: "4", color: "yellow" },
  { id: "WW-104", name: "Avery Brooks", grade: "5", color: "coral" },
  { id: "WW-208", name: "Kai Bennett", grade: "6", color: "blue" },
  { id: "WW-316", name: "Mila Chen", grade: "7", color: "purple" },
  { id: "WW-421", name: "Noah Rivera", grade: "8", color: "yellow" },
  { id: "WW-537", name: "Sofia Patel", grade: "9", color: "green" },
  { id: "WW-1010", name: "Ethan Cole", grade: "10", color: "coral" },
  { id: "WW-1111", name: "Ruby Chen", grade: "11", color: "blue" },
  { id: "WW-1212", name: "Owen Ali", grade: "12", color: "purple" }
];

const englishWords = [
  ["calendar", 4, "easy"], ["journey", 4, "easy"], ["whisper", 4, "easy"], ["favorite", 4, "easy"],
  ["mountain", 5, "easy"], ["library", 5, "easy"], ["picnic", 5, "easy"], ["blanket", 5, "easy"],
  ["sunshine", 5, "easy"], ["discover", 5, "easy"], ["adventure", 6, "easy"], ["remember", 6, "easy"],
  ["neighbor", 6, "medium"], ["beautiful", 6, "medium"], ["different", 6, "medium"], ["curiosity", 6, "medium"],
  ["necessary", 6, "medium"], ["mischievous", 7, "medium"], ["environment", 7, "medium"], ["recommend", 7, "medium"],
  ["embarrass", 7, "medium"], ["rhythm", 7, "medium"], ["temperature", 8, "medium"], ["independent", 8, "medium"],
  ["accommodate", 8, "hard"], ["conscience", 8, "hard"], ["privilege", 8, "hard"], ["perseverance", 9, "hard"],
  ["entrepreneur", 9, "hard"], ["conscientious", 9, "hard"], ["architecture", 9, "hard"], ["onomatopoeia", 9, "hard"],
  ["miscellaneous", 10, "hard"], ["pharaoh", 10, "hard"], ["idiosyncrasy", 11, "hard"], ["silhouette", 11, "hard"]
].map(([spelling, grade, difficulty], index) => ({
  id: `W-${index + 1}`, spelling, grade, difficulty, language: "en"
}));

const gradeCoverageWords = [
  ["EN-G1-easy", "sun", 1, "easy", "en"], ["EN-G1-medium", "kitten", 1, "medium", "en"], ["EN-G1-hard", "because", 1, "hard", "en"],
  ["EN-G2-easy", "jump", 2, "easy", "en"], ["EN-G2-medium", "pocket", 2, "medium", "en"], ["EN-G2-hard", "careful", 2, "hard", "en"],
  ["EN-G3-easy", "cloud", 3, "easy", "en"], ["EN-G3-medium", "story", 3, "medium", "en"], ["EN-G3-hard", "surprise", 3, "hard", "en"],
  ["EN-G4-easy", "pencil", 4, "easy", "en"], ["EN-G4-medium", "garden", 4, "medium", "en"], ["EN-G4-hard", "knowledge", 4, "hard", "en"],
  ["EN-G5-easy", "family", 5, "easy", "en"], ["EN-G5-medium", "thoughtful", 5, "medium", "en"], ["EN-G5-hard", "excellent", 5, "hard", "en"],
  ["EN-G6-easy", "welcome", 6, "easy", "en"], ["EN-G6-medium", "peaceful", 6, "medium", "en"], ["EN-G6-hard", "government", 6, "hard", "en"],
  ["EN-G7-easy", "discuss", 7, "easy", "en"], ["EN-G7-medium", "solution", 7, "medium", "en"], ["EN-G7-hard", "noticeable", 7, "hard", "en"],
  ["EN-G8-easy", "tomorrow", 8, "easy", "en"], ["EN-G8-medium", "guarantee", 8, "medium", "en"], ["EN-G8-hard", "occasion", 8, "hard", "en"],
  ["EN-G9-easy", "celebrate", 9, "easy", "en"], ["EN-G9-medium", "dramatic", 9, "medium", "en"], ["EN-G9-hard", "acquaintance", 9, "hard", "en"],
  ["EN-G10-easy", "responsible", 10, "easy", "en"], ["EN-G10-medium", "confident", 10, "medium", "en"], ["EN-G10-hard", "questionnaire", 10, "hard", "en"],
  ["EN-G11-easy", "ordinary", 11, "easy", "en"], ["EN-G11-medium", "correspond", 11, "medium", "en"], ["EN-G11-hard", "sophisticated", 11, "hard", "en"],
  ["EN-G12-easy", "accomplish", 12, "easy", "en"], ["EN-G12-medium", "exaggerate", 12, "medium", "en"], ["EN-G12-hard", "chrysanthemum", 12, "hard", "en"],
  ["AR-G1-easy", "بَاب", 1, "easy", "ar"], ["AR-G1-medium", "كِتَاب", 1, "medium", "ar"], ["AR-G1-hard", "مَدْرَسَة", 1, "hard", "ar"],
  ["AR-G2-easy", "قَمَر", 2, "easy", "ar"], ["AR-G2-medium", "حَدِيقَة", 2, "medium", "ar"], ["AR-G2-hard", "سَيَّارَة", 2, "hard", "ar"],
  ["AR-G3-easy", "شَمْس", 3, "easy", "ar"], ["AR-G3-medium", "مُعَلِّم", 3, "medium", "ar"], ["AR-G3-hard", "مَكْتَبَة", 3, "hard", "ar"],
  ["AR-G4-easy", "عُصْفُور", 4, "easy", "ar"], ["AR-G4-medium", "سُؤَال", 4, "medium", "ar"], ["AR-G4-hard", "مُسْتَشْفَى", 4, "hard", "ar"],
  ["AR-G5-easy", "بَحْر", 5, "easy", "ar"], ["AR-G5-medium", "رِحْلَة", 5, "medium", "ar"], ["AR-G5-hard", "مَسْؤُولِيَّة", 5, "hard", "ar"],
  ["AR-G6-easy", "أُسْرَة", 6, "easy", "ar"], ["AR-G6-medium", "مُسَابَقَة", 6, "medium", "ar"], ["AR-G6-hard", "اِكْتِشَاف", 6, "hard", "ar"],
  ["AR-G7-easy", "طَبِيعَة", 7, "easy", "ar"], ["AR-G7-medium", "تَجْرِبَة", 7, "medium", "ar"], ["AR-G7-hard", "مُتَطَوِّر", 7, "hard", "ar"],
  ["AR-G8-easy", "مُسْتَقْبَل", 8, "easy", "ar"], ["AR-G8-medium", "تَفَاصِيل", 8, "medium", "ar"], ["AR-G8-hard", "مَعْلُومَات", 8, "hard", "ar"],
  ["AR-G9-easy", "اِخْتِرَاع", 9, "easy", "ar"], ["AR-G9-medium", "مُتَوَازِن", 9, "medium", "ar"], ["AR-G9-hard", "اِسْتِقْلَال", 9, "hard", "ar"],
  ["AR-G10-easy", "مَصْدَر", 10, "easy", "ar"], ["AR-G10-medium", "اِحْتِمَال", 10, "medium", "ar"], ["AR-G10-hard", "تَحَدِّيَات", 10, "hard", "ar"],
  ["AR-G11-easy", "اِسْتِثْمَار", 11, "easy", "ar"], ["AR-G11-medium", "مُتَخَصِّص", 11, "medium", "ar"], ["AR-G11-hard", "اِسْتِرَاتِيجِيَّة", 11, "hard", "ar"],
  ["AR-G12-easy", "مُجْتَمَع", 12, "easy", "ar"], ["AR-G12-medium", "اِسْتِثْنَائِيّ", 12, "medium", "ar"], ["AR-G12-hard", "حَضَارَة", 12, "hard", "ar"]
].map(([id, spelling, grade, difficulty, language]) => ({ id, spelling, grade, difficulty, language }));

const practiceCoverageWords = [
  [1, "en", ["ant", "cap", "dog", "fish", "red"]],
  [2, "en", ["apple", "bed", "flag", "milk", "rabbit"]],
  [3, "en", ["animal", "green", "house", "music", "school"]],
  [4, "en", ["basket", "puzzle", "answer", "silver", "weekday"]],
  [5, "en", ["engine", "forest", "minute", "sudden", "freedom"]],
  [6, "en", ["patient", "honest", "message", "feature", "imagine"]],
  [7, "en", ["ancient", "comfort", "explain", "mystery", "pattern"]],
  [8, "en", ["decision", "festival", "question", "language", "strength"]],
  [9, "en", ["frequent", "orchestra", "research", "calculate", "evidence"]],
  [10, "en", ["innovation", "essential", "influence", "foundation", "civilization"]],
  [11, "en", ["convenient", "particular", "strategy", "reluctant", "sufficient"]],
  [12, "en", ["abundance", "fascinating", "indigenous", "meaningful", "translation"]],
  [1, "ar", ["وَلَدٌ", "بِنْتٌ", "قَلَمٌ", "يَدٌ", "مَاءٌ"]],
  [2, "ar", ["وَرْدَةٌ", "لَبَنٌ", "جَبَلٌ", "نَجْمَةٌ", "ثَوْبٌ"]],
  [3, "ar", ["مَدِينَةٌ", "مَلْعَبٌ", "شَجَرَةٌ", "صَدِيقٌ", "طَعَامٌ"]],
  [4, "ar", ["مِفْتَاحٌ", "رِسَالَةٌ", "غُرْفَةٌ", "طَرِيقٌ", "مِظَلَّةٌ"]],
  [5, "ar", ["مُسَاعَدَةٌ", "مُشَارَكَةٌ", "اِحْتِفَالٌ", "مُهِمَّةٌ", "تَارِيخٌ"]],
  [6, "ar", ["مُخْتَرَعٌ", "مُفَاجَأَةٌ", "اِنْتِظَارٌ", "مَسَافَةٌ", "مُفِيدٌ"]],
  [7, "ar", ["تَأْثِيرٌ", "تَفْكِيرٌ", "مُبَادَرَةٌ", "مَوْهِبَةٌ", "تَطَوُّرٌ"]],
  [8, "ar", ["اِتِّصَالٌ", "مُقَارَنَةٌ", "مَعْرِفَةٌ", "اِحْتِرَامٌ", "تَفَاؤُلٌ"]],
  [9, "ar", ["اِسْتِكْشَافٌ", "مُسَاهَمَةٌ", "اِسْتِعْدَادٌ", "اِتِّجَاهٌ", "مُتَسَاوٍ"]],
  [10, "ar", ["تَحْلِيلٌ", "اِسْتِمْرَارٌ", "مُعَاصِرٌ", "اِحْتِيَاجٌ", "اِسْتِقْرَارٌ"]],
  [11, "ar", ["اِسْتِقْبَالٌ", "مُتَخَيَّلٌ", "اِعْتِمَادٌ", "اِقْتِصَادٌ", "مُحْتَمَلٌ"]],
  [12, "ar", ["اِسْتِقْرَائِيٌّ", "مُسْتَدَامٌ", "اِسْتِرْشَادٌ", "تِكْنُولُوجِيَا", "مُتَجَدِّدٌ"]]
].flatMap(([grade, language, spellings]) => spellings.map((spelling, index) => ({
  id: `XP-${language.toUpperCase()}-G${grade}-${String(index + 1).padStart(2, "0")}`,
  spelling,
  grade,
  difficulty: ["easy", "easy", "medium", "medium", "hard"][index],
  language
})));

const wordBank = [...englishWords, ...gradeCoverageWords, ...practiceCoverageWords];

const palettes = {
  coral: ["#f8e6e1", "#a76d5d"], blue: ["#e3edf3", "#5a7d91"],
  purple: ["#eee8f5", "#806a9e"], yellow: ["#f5efdc", "#9d8750"],
  green: ["#e5f0e6", "#64856a"]
};
const AUTH_REDIRECT_URL = "https://sabrin235.github.io/spellingbee2/";

function freshState() {
  return {
    participants: structuredClone(demoParticipants),
    words: structuredClone(wordBank),
    practiceSessions: [],
    competition: null
  };
}

const supabaseClient = window.supabase?.createClient
  ? window.supabase.createClient(
    window.WORDWELL_SUPABASE_URL,
    window.WORDWELL_SUPABASE_PUBLISHABLE_KEY
  )
  : null;
let state = freshState();
let stateRevision = null;
let databaseReady = false;
let saveBlocked = false;
let saveQueue = Promise.resolve(true);
let activeView = "overview";
let practiceRun = null;
let currentUser = null;
let signUpMode = false;
let adminAccounts = [];
let signedInStudents = [];
let pendingStudentId = null;
let toastTimer;
let confirmationAction = null;
let pendingVoiceListener = null;
let pendingVoiceTimeout = null;
let skipWordInProgress = false;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const resendConfirmationButton = (() => {
  let button = $("#resend-confirmation");
  if (button) return button;
  button = document.createElement("button");
  button.type = "button";
  button.id = "resend-confirmation";
  button.className = "text-button hidden";
  button.textContent = "Resend confirmation email";
  const loginError = $("#login-error");
  if (!loginError) throw new Error("The login form is missing its error message element.");
  loginError.insertAdjacentElement("afterend", button);
  return button;
})();

function setDatabaseStatus(message, failed = false) {
  const indicator = $(".saved-indicator");
  indicator.innerHTML = `<i></i> ${escapeHtml(message)}`;
  indicator.classList.toggle("error", failed);
}

function renderCurrentDate() {
  const now = new Date();
  const dateElement = $("#current-date");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  dateElement.dateTime = `${now.getFullYear()}-${month}-${day}`;
  dateElement.textContent = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(now).toUpperCase();
}

function isValidState(value) {
  return value && Array.isArray(value.participants) && Array.isArray(value.words) &&
    Array.isArray(value.practiceSessions);
}

async function selectWorkspace() {
  const { data, error } = await supabaseClient.rpc("wordwell_get_workspace");
  if (error) throw error;
  return data;
}

async function loadAuthenticatedUser(authUser) {
  const { data: profile, error: profileError } = await supabaseClient
    .from("wordwell_profiles")
    .select("user_id, role, display_name, participant_id")
    .eq("user_id", authUser.id)
    .single();
  if (profileError) throw profileError;
  const labels = { admin: "Administrator", organizer: "Organizer", judge: "Judge", student: "Student" };
  if (!labels[profile.role]) throw new Error("Your Wordwell account has no valid role. Contact an administrator.");
  currentUser = {
    id: authUser.id,
    role: profile.role,
    name: profile.display_name || authUser.email.split("@")[0],
    participantId: profile.participant_id
  };
  const workspace = await selectWorkspace();
  if (!workspace || !isValidState(workspace.state) || !Number.isInteger(workspace.revision)) {
    throw new Error("The shared Wordwell database has no valid workspace state.");
  }
  state = { ...freshState(), ...workspace.state };
  stateRevision = workspace.revision;
  databaseReady = true;
  saveBlocked = false;
  setDatabaseStatus("Saved to Supabase");
  if (state.competition?.status === "live" &&
      state.competition.entries.filter(entry => entry.status === "active").length <= 1) {
    completeCompetition(state.competition, state.competition.entries.some(entry => entry.status === "active"));
    if (!await persist()) throw new Error("Could not save the updated competition results.");
  }
  $("#login-error").textContent = "";
  $("#app-shell").classList.remove("hidden");
  $("#login-screen").classList.add("hidden");
  renderOverview();
  applyRole();
  const initialView = profile.role === "student" ? "practice"
    : profile.role === "judge" || profile.role === "organizer" ? "competition" : "overview";
  navigate(initialView);
}

async function initializeDatabase() {
  setDatabaseStatus("Connecting to Supabase…");
  try {
    if (!supabaseClient) throw new Error("Supabase JS did not load.");
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    if (!data.session) {
      databaseReady = false;
      currentUser = null;
      setDatabaseStatus("Sign in to connect");
      $("#login-screen").classList.remove("hidden");
      $("#app-shell").classList.add("hidden");
      return;
    }
    await loadAuthenticatedUser(data.session.user);
  } catch (error) {
    console.error("Could not connect to the Wordwell Supabase database.", error);
    currentUser = null;
    databaseReady = false;
    setDatabaseStatus("Database unavailable", true);
    $("#login-error").textContent = error.message || "Could not connect to Supabase. Apply the database migration and check the project settings.";
    $("#login-screen").classList.remove("hidden");
    $("#app-shell").classList.add("hidden");
  }
}

function persist() {
  const snapshot = structuredClone(state);
  saveQueue = saveQueue.then(async () => {
    if (!databaseReady || stateRevision === null) throw new Error("The database connection is not ready.");
    if (saveBlocked) throw new Error("This workspace changed elsewhere. Refresh before saving again.");
    const { data, error } = await supabaseClient.rpc("wordwell_update_workspace", {
      p_state: snapshot,
      p_expected_revision: stateRevision
    });
    if (error) throw error;
    if (!Number.isInteger(data)) {
      saveBlocked = true;
      throw new Error("The shared workspace changed elsewhere. Refresh before making more changes.");
    }
    stateRevision = data;
    setDatabaseStatus("Saved to Supabase");
    return true;
  }).catch(error => {
    console.error("Could not save Wordwell data to Supabase.", error);
    setDatabaseStatus("Could not save", true);
    showToast(error.message || "Saving to Supabase failed. Check your connection and try again.");
    return false;
  });
  return saveQueue;
}

function canAccessView(view) {
  const allowedRoles = {
    overview: ["admin", "organizer", "judge", "student"],
    practice: ["admin", "student"],
    competition: ["admin", "organizer", "judge"],
    participants: ["admin", "organizer", "judge"],
    words: ["admin", "organizer"],
    accounts: ["admin"]
  };
  return Boolean(currentUser && allowedRoles[view]?.includes(currentUser.role));
}

function requireRole(roles, message = "Your role does not have permission to do that.") {
  if (saveBlocked) {
    showToast("Refresh the page before making more changes.");
    return false;
  }
  if (currentUser && roles.includes(currentUser.role)) return true;
  showToast(message);
  return false;
}

function applyRole() {
  const role = currentUser?.role;
  $("#login-screen").classList.toggle("hidden", Boolean(currentUser));
  $("#app-shell").classList.toggle("hidden", !currentUser);
  if (!currentUser) return;
  const labels = { admin: "Administrator", organizer: "Organizer", judge: "Judge", student: "Student" };
  const label = labels[role];
  const participant = state.participants.find(person => person.id === currentUser.participantId);
  currentUser.name = role === "student" && participant ? participant.name : currentUser.name;
  $("#sidebar-user").textContent = currentUser.name;
  $("#sidebar-role").textContent = label;
  $("#sidebar-avatar").textContent = initials(currentUser.name);
  $("#role-chip").textContent = label;
  $(".welcome-row h1").innerHTML = role === "student"
    ? `Welcome back,<br class="mobile-break"> ${escapeHtml(currentUser.name.split(" ")[0])}.`
    : role === "judge" ? "The bee is yours<br class=\"mobile-break\"> to call."
      : role === "organizer" ? "Let's make this<br class=\"mobile-break\"> a great bee."
        : "Your spelling bee<br class=\"mobile-break\"> studio is ready.";
  $(".welcome-row .lead").textContent = role === "student"
    ? "Pick a practice round and keep growing, one word at a time."
    : role === "judge" ? "Your competition desk and official answer tools are ready."
      : role === "organizer" ? "Manage your spellers and prepare the next competition."
        : "Manage your workspace, participants, practice, and competitions.";
  $$("[data-roles]").forEach(element => {
    element.classList.toggle("hidden", !element.dataset.roles.split(",").includes(role));
  });
  if (!canAccessView(activeView)) {
    const initialView = role === "student" ? "practice" : role === "judge" || role === "organizer" ? "competition" : "overview";
    navigate(initialView);
  }
}

async function signIn(email, password) {
  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email: email.trim(), password });
    if (error) throw error;
    if (!data.user) throw new Error("Supabase did not return a signed-in user.");
    await loadAuthenticatedUser(data.user);
  } catch (error) {
    console.error("Could not sign in to Wordwell.", error);
    $("#login-error").textContent = error.message || "Sign-in failed. Check your email and password.";
    if (error.code === "email_not_confirmed" || /email not confirmed/i.test(error.message || "")) {
      resendConfirmationButton.classList.remove("hidden");
    }
    currentUser = null;
    databaseReady = false;
  }
}

async function signUp(email, password, displayName) {
  try {
    const { data, error } = await supabaseClient.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { display_name: displayName.trim() },
        emailRedirectTo: AUTH_REDIRECT_URL
      }
    });
    if (error) throw error;
    if (!data.session) {
      $("#login-error").textContent = "Signup was accepted, but this does not confirm email delivery. Supabase's default mailer only sends to project team addresses; configure custom SMTP to email students.";
      resendConfirmationButton.classList.remove("hidden");
      return;
    }
    resendConfirmationButton.classList.add("hidden");
    await loadAuthenticatedUser(data.user);
    showToast("Student account created. Staff can see you in Participants; ask an admin to link your roster profile for practice.");
  } catch (error) {
    console.error("Could not create the Wordwell account.", error);
    $("#login-error").textContent = error.message || "Account creation failed.";
  }
}

async function resendConfirmation() {
  const email = $("#login-email").value.trim();
  if (!email) {
    $("#login-error").textContent = "Enter your email address to resend the confirmation link.";
    return;
  }
  try {
    const { error } = await supabaseClient.auth.resend({
      type: "signup",
      email,
      options: { emailRedirectTo: AUTH_REDIRECT_URL }
    });
    if (error) throw error;
    $("#login-error").textContent = "Supabase accepted the request, but this does not confirm delivery. Its default mailer only sends to project team addresses; configure custom SMTP to email students.";
  } catch (error) {
    console.error("Could not resend the Wordwell confirmation email.", error);
    $("#login-error").textContent = error.message || "Could not resend the confirmation email.";
  }
}

function setSignUpMode(enabled) {
  signUpMode = enabled;
  $("#signup-name-field").classList.toggle("hidden", !enabled);
  $("#login-submit").textContent = enabled ? "Create student account" : "Sign in";
  $("#toggle-signup").textContent = enabled ? "Already have an account? Sign in" : "Create a student account";
  $("#login-subtitle").textContent = enabled
    ? "New accounts start with the student role. An administrator assigns other roles."
    : "Sign in with the email and password for your Wordwell account.";
}

async function signOut() {
  const { error } = await supabaseClient.auth.signOut();
  if (error) {
    console.error("Could not sign out of Wordwell.", error);
    showToast("Sign out failed. Please try again.");
    return;
  }
  currentUser = null;
  practiceRun = null;
  databaseReady = false;
  $("#app-shell").classList.add("hidden");
  $("#login-screen").classList.remove("hidden");
  $("#login-form").reset();
  setSignUpMode(false);
  $("#login-error").textContent = "";
  setDatabaseStatus("Sign in to connect");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0].toUpperCase()).join("");
}

function avatar(participant, extraClass = "") {
  const [background, color] = palettes[participant.color] || palettes.green;
  return `<span class="avatar ${extraClass}" style="background:${background};color:${color}">${escapeHtml(initials(participant.name))}</span>`;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function getWordLanguage(word) {
  return word?.language === "ar" ? "ar" : "en";
}

function wordLanguageLabel(language) {
  if (language === "mixed") return "Mixed English & Arabic";
  return language === "ar" ? "Arabic" : "English";
}

function normalizeSpelling(value, language) {
  const normalized = value.normalize("NFC").trim();
  return language === "ar"
    ? normalized.replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/\s+/g, " ")
    : normalized.toLocaleLowerCase("en-US");
}

function speakWord(word) {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance !== "function") {
    showToast("Spoken audio is not supported in this browser.");
    return;
  }
  const language = getWordLanguage(word);
  const spelling = word.spelling;
  const synthesis = window.speechSynthesis;
  if (pendingVoiceTimeout !== null) clearTimeout(pendingVoiceTimeout);
  if (pendingVoiceListener) synthesis.removeEventListener("voiceschanged", pendingVoiceListener);
  pendingVoiceTimeout = null;
  pendingVoiceListener = null;
  synthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(spelling);
  utterance.lang = language === "ar" ? "ar-SA" : "en-US";
  utterance.rate = 0.85;
  utterance.volume = 1;
  utterance.onerror = () => showToast("Audio playback failed. Check your browser's sound settings.");
  const hasLanguageVoice = voices => voices.some(item =>
    language === "ar"
      ? item.lang.toLowerCase().startsWith("ar")
      : item.lang.toLowerCase().startsWith("en-")
  );
  const play = voices => {
    const voice = voices.find(item => language === "ar"
      ? item.lang.toLowerCase().startsWith("ar")
      : item.lang.toLowerCase().startsWith("en-us"))
      || (language === "en" ? voices.find(item => item.lang.toLowerCase().startsWith("en-")) : null)
      || null;
    utterance.voice = voice;
    if (language === "ar" && !voice) {
      showToast("No Arabic speech voice was found. Install an Arabic voice in your device's speech settings.");
    }
    synthesis.speak(utterance);
  };
  const voices = synthesis.getVoices();
  if (voices.length && (language !== "ar" || hasLanguageVoice(voices))) {
    play(voices);
    return;
  }
  const playWhenReady = () => {
    const availableVoices = synthesis.getVoices();
    if (!availableVoices.length || (language === "ar" && !hasLanguageVoice(availableVoices))) return;
    if (pendingVoiceTimeout !== null) clearTimeout(pendingVoiceTimeout);
    synthesis.removeEventListener("voiceschanged", playWhenReady);
    pendingVoiceTimeout = null;
    pendingVoiceListener = null;
    play(availableVoices);
  };
  pendingVoiceListener = playWhenReady;
  synthesis.addEventListener("voiceschanged", playWhenReady);
  pendingVoiceTimeout = setTimeout(() => {
    synthesis.removeEventListener("voiceschanged", playWhenReady);
    pendingVoiceListener = null;
    pendingVoiceTimeout = null;
    play(synthesis.getVoices());
  }, 1200);
}

function requestConfirmation(title, message, confirmLabel, action) {
  $("#confirmation-title").textContent = title;
  $("#confirmation-message").textContent = message;
  $("#confirmation-accept").textContent = confirmLabel;
  confirmationAction = action;
  $("#confirmation-dialog").showModal();
}

function navigate(view) {
  if (!canAccessView(view)) {
    showToast("That page is not available for your role.");
    return;
  }
  activeView = view;
  $$(".view").forEach(section => section.classList.toggle("active", section.id === `view-${view}`));
  $$(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  const labels = { overview: "Overview", practice: "Practice", competition: "Competition", participants: "Participants", words: "Words", accounts: "User roles" };
  $("#breadcrumb-current").textContent = labels[view];
  if (view === "competition") renderCompetition();
  if (view === "participants") {
    renderParticipants();
    loadSignedInStudents();
  }
  if (view === "words") renderWords();
  if (view === "accounts") loadAdminAccounts();
  if (view === "practice") renderPracticeView();
}

function renderOverview() {
  const visibleSessions = currentUser?.role === "student"
    ? state.practiceSessions.filter(session => session.participantId === currentUser.participantId)
    : state.practiceSessions;
  $("#stat-participants").textContent = String(state.participants.length).padStart(2, "0");
  $("#stat-words").textContent = String(state.words.length);
  const total = visibleSessions.reduce((sum, session) => sum + session.total, 0);
  const correct = visibleSessions.reduce((sum, session) => sum + session.score, 0);
  $("#stat-practice").innerHTML = `${total ? Math.round(correct / total * 100) : 0}<span class="stat-unit">%</span>`;
  $("#stat-session-count").textContent = visibleSessions.length
    ? `${visibleSessions.length} session${visibleSessions.length === 1 ? "" : "s"} completed`
    : "No sessions yet";
  $("#roster-preview").innerHTML = state.participants.slice(0, 3).map(person =>
    `<div class="roster-row">${avatar(person)}<strong>${escapeHtml(person.name)}</strong><span>Grade ${escapeHtml(person.grade)}</span></div>`
  ).join("") || `<div class="recent-empty"><span class="empty-icon">♙</span><div><strong>Your roster is ready to grow</strong></div></div>`;
  const recent = visibleSessions[0];
  $("#recent-practice").innerHTML = recent
    ? `<span class="empty-icon">✳</span><div><strong>${escapeHtml(recent.name)} · ${recent.score}/${recent.total} correct</strong><span>${new Date(recent.date).toLocaleDateString()} · ${escapeHtml(recent.difficulty)} words</span></div>`
    : `<span class="empty-icon">✳</span><div><strong>Your story starts here</strong><span>Finish a practice session and it will show up here.</span></div>`;
}

function renderParticipants() {
  $("#participant-count-chip").textContent = `${state.participants.length} speller${state.participants.length === 1 ? "" : "s"}`;
  $("#participant-table").innerHTML = state.participants.map(person => {
    const entry = state.competition?.entries?.find(item => item.participantId === person.id);
    const place = entry?.place || state.competition?.placements?.find(item => item.participantId === person.id)?.place;
    const label = place ? `${placeLabel(place)} place`
      : entry?.status === "eliminated" ? "Eliminated" : entry?.status === "winner" ? "1st place" : "Ready";
    const actions = ["admin", "organizer"].includes(currentUser?.role)
      ? `<td><button class="remove-button" type="button" data-remove-participant="${escapeHtml(person.id)}" aria-label="Remove ${escapeHtml(person.name)}">Remove</button></td>`
      : "";
    return `<tr><td><div class="person-cell">${avatar(person)}${escapeHtml(person.name)}</div></td><td>Grade ${escapeHtml(person.grade)}</td><td class="id-cell">${escapeHtml(person.id)}</td><td><span class="status-pill">${label}</span></td>${actions}</tr>`;
  }).join("");
}

async function loadSignedInStudents() {
  if (!requireRole(["admin", "organizer", "judge"])) return;
  signedInStudents = [];
  $("#signed-in-student-count").textContent = "0 students";
  $("#signed-in-student-table").innerHTML = "";
  $("#student-account-status").textContent = "Loading signed-in students…";
  const { data, error } = await supabaseClient.rpc("wordwell_staff_list_signed_in_students");
  if (error) {
    console.error("Could not load signed-in Wordwell students.", error);
    $("#student-account-status").textContent = "Could not load signed-in students.";
    showToast(error.message || "Could not load signed-in students. Try again.");
    return;
  }
  if (!Array.isArray(data) || data.some(student =>
    !student || typeof student.user_id !== "string" || typeof student.display_name !== "string" ||
    (student.participant_id !== null && typeof student.participant_id !== "string")
  )) {
    console.error("The signed-in student response was invalid.", data);
    $("#student-account-status").textContent = "Could not load signed-in students.";
    showToast("The signed-in student list response was invalid. Try again.");
    return;
  }
  signedInStudents = data;
  renderSignedInStudents();
}

function renderSignedInStudents() {
  const canAddStudents = ["admin", "organizer"].includes(currentUser?.role);
  $("#signed-in-student-count").textContent =
    `${signedInStudents.length} student${signedInStudents.length === 1 ? "" : "s"}`;
  $("#student-account-status").textContent =
    "Only student accounts that have signed in are listed. Email addresses are not shown.";
  $("#signed-in-student-table").innerHTML = signedInStudents.map(student => `
    <tr>
      <td>${escapeHtml(student.display_name || "Student")}</td>
      <td>${student.participant_id
        ? escapeHtml(student.participant_id)
        : `<span class="status-pill">Not linked</span>`}</td>
      ${canAddStudents ? `<td>${student.participant_id
        ? `<span class="status-pill">Added</span>`
        : `<button class="secondary-button" type="button" data-add-student-to-roster="${escapeHtml(student.user_id)}">Add to roster</button>`}</td>` : ""}
    </tr>
  `).join("") || `<tr><td colspan="${canAddStudents ? 3 : 2}" class="word-empty">No students have signed in yet.</td></tr>`;
}

function openStudentRosterDialog(userId) {
  if (!requireRole(["admin", "organizer"])) return;
  const student = signedInStudents.find(item => item.user_id === userId);
  if (!student) return showToast("Refresh the student list and try again.");
  if (student.participant_id) return showToast("This student is already linked to a roster participant.");
  pendingStudentId = student.user_id;
  $("#student-roster-name").textContent = student.display_name || "Student";
  $("#student-roster-grade").value = "";
  $("#student-roster-dialog").showModal();
}

async function addSignedInStudentToRoster(student, grade) {
  if (!requireRole(["admin", "organizer"])) return false;
  if (!Number.isInteger(grade) || grade < 1 || grade > 12) {
    showToast("Choose a grade from 1 to 12.");
    return false;
  }
  if (student.participant_id) {
    showToast("This student is already linked to a roster participant.");
    return false;
  }
  if (!databaseReady || stateRevision === null) {
    showToast("Wait for the workspace to finish loading before adding a student.");
    return false;
  }
  const lastSaveSucceeded = await saveQueue;
  if (!lastSaveSucceeded || saveBlocked) {
    showToast("Refresh the workspace before adding a student to the roster.");
    return false;
  }

  const submitButton = $("#student-roster-submit");
  submitButton.disabled = true;
  const { data, error } = await supabaseClient.rpc("wordwell_staff_add_student_to_roster", {
    p_user_id: student.user_id,
    p_grade: grade
  });
  if (error) {
    console.error("Could not add the signed-in student to the roster.", error);
    submitButton.disabled = false;
    showToast(error.message || "Could not add the student to the roster. Try again.");
    return false;
  }
  const result = Array.isArray(data) && data.length === 1 &&
    typeof data[0].participant_id === "string" && Number.isInteger(data[0].revision)
    ? data[0]
    : null;
  if (!result) {
    console.error("The student roster update response was invalid.", data);
    submitButton.disabled = false;
    saveBlocked = true;
    setDatabaseStatus("Refresh required", true);
    showToast("The student may have been added. Refresh the workspace before making more changes.");
    return false;
  }

  const { data: workspace, error: workspaceError } = await supabaseClient.rpc("wordwell_get_workspace");
  if (workspaceError || !workspace || !isValidState(workspace.state) ||
      !Number.isInteger(workspace.revision) || workspace.revision < result.revision ||
      !workspace.state.participants.some(person => person.id === result.participant_id)) {
    console.error("The roster was updated but could not be refreshed.", workspaceError || workspace);
    submitButton.disabled = false;
    saveBlocked = true;
    setDatabaseStatus("Refresh required", true);
    showToast("The student was added, but the roster could not be refreshed. Reload before continuing.");
    return false;
  }

  state = { ...freshState(), ...workspace.state };
  stateRevision = workspace.revision;
  databaseReady = true;
  saveBlocked = false;
  setDatabaseStatus("Saved to Supabase");
  renderParticipants();
  renderOverview();
  renderPracticeView();
  submitButton.disabled = false;
  $("#student-roster-dialog").close();
  pendingStudentId = null;
  showToast(`${student.display_name || "Student"} added to the participant roster.`);
  await loadSignedInStudents();
  return true;
}

function renderWords() {
  const competitionLive = state.competition?.status === "live";
  const form = $("#word-form");
  form.querySelectorAll("input, select, button").forEach(control => {
    control.disabled = competitionLive;
  });
  $("#word-live-notice").classList.toggle("hidden", !competitionLive);
  $("#word-count-chip").textContent = `${state.words.length} word${state.words.length === 1 ? "" : "s"}`;
  const sortedWords = [...state.words].sort((a, b) => a.spelling.localeCompare(b.spelling));
  $("#word-table").innerHTML = sortedWords.map(word => `
    <tr>
      <td dir="auto">${escapeHtml(word.spelling)}</td>
      <td>${wordLanguageLabel(getWordLanguage(word))}</td>
      <td>Grade ${escapeHtml(word.grade)}</td>
      <td>${escapeHtml(word.difficulty.charAt(0).toUpperCase() + word.difficulty.slice(1))}</td>
      <td><button class="remove-button" type="button" data-remove-word="${escapeHtml(word.id)}"${competitionLive ? " disabled" : ""}>Remove</button></td>
    </tr>
  `).join("") || `<tr><td colspan="5" class="word-empty">No words yet. Add a word to enable practice and competitions.</td></tr>`;
}

async function loadAdminAccounts() {
  if (!requireRole(["admin"])) return;
  $("#account-status").textContent = "Loading accounts…";
  const { data, error } = await supabaseClient.rpc("wordwell_admin_list_users");
  if (error) {
    console.error("Could not load Wordwell accounts.", error);
    $("#account-status").textContent = "Could not load accounts.";
    showToast(error.message || "Could not load accounts. Try again.");
    return;
  }
  if (!Array.isArray(data)) {
    console.error("The account list response was invalid.", data);
    $("#account-status").textContent = "Could not load accounts.";
    showToast("The account list response was invalid. Try again.");
    return;
  }
  adminAccounts = data;
  renderAdminAccounts();
}

function renderAdminAccounts() {
  const roles = [
    ["student", "Student"],
    ["organizer", "Organizer"],
    ["judge", "Judge"],
    ["admin", "Admin"]
  ];
  $("#account-count-chip").textContent = `${adminAccounts.length} account${adminAccounts.length === 1 ? "" : "s"}`;
  $("#account-status").textContent = "Role changes take effect after the user signs out and back in.";
  $("#account-table").innerHTML = adminAccounts.map(account => {
    const isCurrentAccount = account.user_id === currentUser?.id;
    const roleControl = isCurrentAccount
      ? `<span class="status-pill">Current admin account</span>`
      : `<div class="account-role-control"><select data-account-role aria-label="Role for ${escapeHtml(account.email)}">${roles.map(([role, label]) =>
        `<option value="${role}"${account.role === role ? " selected" : ""}>${label}</option>`
      ).join("")}</select><button class="secondary-button" type="button" data-save-account-role="${escapeHtml(account.user_id)}">Save role</button></div>`;
    return `<tr><td>${escapeHtml(account.email || "No email address")}</td><td>${escapeHtml(account.display_name || "—")}</td><td>${roleControl}</td></tr>`;
  }).join("") || `<tr><td colspan="3" class="word-empty">No accounts found.</td></tr>`;
}

function requestAdminAccountRoleChange(button) {
  if (!requireRole(["admin"])) return;
  const account = adminAccounts.find(item => item.user_id === button.dataset.saveAccountRole);
  const selectedRole = button.closest("tr")?.querySelector("[data-account-role]")?.value;
  const roleLabels = { admin: "Admin", organizer: "Organizer", judge: "Judge", student: "Student" };
  if (!account || !roleLabels[selectedRole]) return showToast("Refresh the account list and try again.");
  if (account.user_id === currentUser.id) return showToast("You cannot change your own admin role here.");
  if (selectedRole === account.role) return showToast("Choose a different role before saving.");
  requestConfirmation(
    selectedRole === "admin" ? "Grant admin access?" : "Change this account's role?",
    `Set ${account.email} to ${roleLabels[selectedRole]}? They must sign out and back in for the change to take effect.`,
    "Update role",
    () => saveAdminAccountRole(account.user_id, selectedRole)
  );
}

async function saveAdminAccountRole(userId, role) {
  if (!requireRole(["admin"])) return;
  const account = adminAccounts.find(item => item.user_id === userId);
  if (!account) return showToast("Refresh the account list and try again.");
  const button = $(`[data-save-account-role="${userId}"]`);
  const select = button?.closest("tr")?.querySelector("[data-account-role]");
  if (!button || !select) return showToast("Refresh the account list and try again.");
  button.disabled = true;
  select.disabled = true;
  const { data, error } = await supabaseClient.rpc("wordwell_admin_set_user_role", {
    p_user_id: userId,
    p_role: role
  });
  if (error) {
    console.error("Could not change the Wordwell account role.", error);
    button.disabled = false;
    select.disabled = false;
    showToast(error.message || "Could not change the account role. Try again.");
    return;
  }
  const updatedAccount = Array.isArray(data) && data.length === 1 && data[0].user_id === userId
    ? data[0]
    : null;
  if (!updatedAccount || updatedAccount.role !== role) {
    console.error("The account role update response was invalid.", data);
    await loadAdminAccounts();
    showToast("Could not verify the role update. Check the refreshed account list.");
    return;
  }
  account.role = updatedAccount.role;
  renderAdminAccounts();
  const roleLabel = { admin: "Admin", organizer: "Organizer", judge: "Judge", student: "Student" }[account.role];
  showToast(`${account.email} is now ${roleLabel}. They must sign out and back in.`);
}

function canEditWordBank() {
  if (!requireRole(["admin", "organizer"])) return false;
  if (state.competition?.status === "live") {
    showToast("Word changes are paused while a competition is live.");
    return false;
  }
  return true;
}

async function addWord(event) {
  event.preventDefault();
  if (!canEditWordBank()) return;
  const spelling = $("#new-word-spelling").value.trim();
  const grade = Number($("#new-word-grade").value);
  const difficulty = $("#new-word-difficulty").value;
  const language = $("#new-word-language").value;
  if (!spelling) return showToast("Enter a word spelling.");
  if (!Number.isInteger(grade) || grade < 1 || grade > 12 ||
      !["easy", "medium", "hard"].includes(difficulty) || !["en", "ar"].includes(language)) {
    return showToast("Choose a language, a grade from 1 to 12, and a valid difficulty.");
  }
  const containsArabicLetters = /[\u0621-\u064A\u066E-\u06D3\u06FA-\u06FC\u0750-\u077F\u08A0-\u08FF]/u.test(spelling);
  const containsLatinLetters = /[a-z]/i.test(spelling);
  if (language === "ar" && (!containsArabicLetters || containsLatinLetters)) {
    return showToast("You selected Arabic. Type the word using Arabic letters.");
  }
  if (language === "en" && containsArabicLetters) {
    return showToast("You selected English. Type the word using English letters.");
  }
  if (state.words.some(word =>
    getWordLanguage(word) === language && normalizeSpelling(word.spelling, language) === normalizeSpelling(spelling, language)
  )) {
    return showToast("That word is already in the word bank.");
  }
  let id;
  do {
    id = `W-C-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  } while (state.words.some(word => word.id === id));
  state.words.push({ id, spelling, grade, difficulty, language });
  if (!await persist()) {
    state.words = state.words.filter(word => word.id !== id);
    renderWords();
    return;
  }
  $("#word-form").reset();
  $("#new-word-grade").value = "4";
  $("#new-word-language").value = "en";
  $("#new-word-difficulty").value = "medium";
  renderWords();
  renderOverview();
  showToast(`${spelling} added to the shared word bank.`);
}

function removeWord(wordId) {
  if (!canEditWordBank()) return;
  const word = state.words.find(item => item.id === wordId);
  if (!word) return showToast("That word is no longer in the word bank.");
  requestConfirmation(
    "Remove this word?",
    `${word.spelling} will no longer be used in practice or future competitions. Saved competition history will remain.`,
    "Remove word",
    async () => {
      if (!canEditWordBank()) return;
      if (!state.words.some(item => item.id === wordId)) {
        return showToast("That word is no longer in the word bank.");
      }
      const previousWords = state.words;
      state.words = previousWords.filter(item => item.id !== wordId);
      if (!await persist()) {
        state.words = previousWords;
        renderWords();
        return;
      }
      renderWords();
      renderOverview();
      showToast(`${word.spelling} removed from the shared word bank.`);
    }
  );
}

function removeParticipant(participantId) {
  if (!requireRole(["admin", "organizer"])) return;
  const participant = state.participants.find(person => person.id === participantId);
  if (!participant) return showToast("That participant is no longer on the roster.");
  if (state.competition?.status !== "complete" &&
      state.competition?.entries?.some(entry => entry.participantId === participantId)) {
    return showToast("Cancel or finish the current competition before removing one of its spellers.");
  }
  requestConfirmation(
    "Remove this speller?",
    `${participant.name} will be removed from the roster. Saved practice sessions and competition results will remain.`,
    "Remove speller",
    async () => {
      const previousParticipants = state.participants;
      state.participants = previousParticipants.filter(person => person.id !== participantId);
      if (!await persist()) {
        state.participants = previousParticipants;
        return;
      }
      renderParticipants();
      renderOverview();
      renderPracticeView();
      showToast(`${participant.name} removed from the roster.`);
    }
  );
}

function renderPracticeView() {
  const select = $("#practice-participant");
  const previous = select.value;
  const gradeSelect = $("#practice-grade");
  const previousGrade = gradeSelect.value;
  const gradeWasInitialized = gradeSelect.dataset.initialized === "true";
  const participants = currentUser?.role === "student"
    ? state.participants.filter(person => person.id === currentUser.participantId)
    : state.participants;
  select.innerHTML = participants.map(person =>
    `<option value="${escapeHtml(person.id)}">${escapeHtml(person.name)} · Grade ${escapeHtml(person.grade)}</option>`
  ).join("");
  if (participants.some(person => person.id === previous)) select.value = previous;
  const selectedParticipant = participants.find(person => person.id === select.value);
  if (currentUser?.role === "student") {
    gradeSelect.value = selectedParticipant?.grade || "any";
    gradeSelect.disabled = true;
  } else {
    gradeSelect.disabled = false;
    gradeSelect.value = gradeWasInitialized && Array.from(gradeSelect.options).some(option => option.value === previousGrade)
      ? previousGrade
      : selectedParticipant?.grade || "any";
  }
  gradeSelect.dataset.initialized = "true";
  $("#practice-participant-field").classList.toggle("hidden", currentUser?.role === "student");
  $("#practice-setup").classList.toggle("hidden", Boolean(practiceRun));
  $("#practice-play").classList.toggle("hidden", !practiceRun);
  $("#practice-result").classList.add("hidden");
  if (currentUser?.role === "student" && !participants.length) {
    showToast("Your student profile is not on the roster. Ask an organizer for help.");
  }
  renderPracticeHistory();
}

function renderPracticeHistory() {
  const history = $("#practice-history");
  const sessions = currentUser?.role === "student"
    ? state.practiceSessions.filter(session => session.participantId === currentUser.participantId)
    : state.practiceSessions;
  history.innerHTML = sessions.slice(0, 3).map(session =>
    `<div class="history-item">${escapeHtml(session.name)} · ${session.score}/${session.total}<span>${new Date(session.date).toLocaleDateString()}</span></div>`
  ).join("") || `<div class="history-item">No sessions yet<span>Complete a session to see your progress.</span></div>`;
}

function pickWords({ difficulty, count, excludeIds = [], language = "en", grade = "any" }) {
  const excluded = new Set(excludeIds);
  const eligible = state.words.filter(word =>
    (difficulty === "any" || word.difficulty === difficulty) &&
    (language === "mixed" || getWordLanguage(word) === language) &&
    (grade === "any" || String(word.grade) === String(grade)) &&
    !excluded.has(word.id)
  );
  const shuffle = words => {
    for (let i = words.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [words[i], words[j]] = [words[j], words[i]];
    }
  };
  shuffle(eligible);
  if (language !== "mixed") return eligible.slice(0, count);

  const englishWords = eligible.filter(word => getWordLanguage(word) === "en");
  const arabicWords = eligible.filter(word => getWordLanguage(word) === "ar");
  const mixedWords = [];
  let nextLanguage = Math.random() < 0.5 ? "en" : "ar";
  while (englishWords.length || arabicWords.length) {
    const preferredWords = nextLanguage === "en" ? englishWords : arabicWords;
    const alternateWords = nextLanguage === "en" ? arabicWords : englishWords;
    if (preferredWords.length) {
      mixedWords.push(preferredWords.pop());
      nextLanguage = nextLanguage === "en" ? "ar" : "en";
    } else if (alternateWords.length) {
      mixedWords.push(alternateWords.pop());
      nextLanguage = nextLanguage === "en" ? "ar" : "en";
    }
  }
  return mixedWords.slice(0, count);
}

function startPractice() {
  if (!requireRole(["admin", "organizer", "judge", "student"])) return;
  const participant = state.participants.find(person => person.id === $("#practice-participant").value);
  if (!participant) return showToast("Add a speller before starting practice.");
  if (currentUser.role === "student" && participant.id !== currentUser.participantId) {
    return showToast("Students can only practice with their own profile.");
  }
  const difficulty = $("#practice-difficulty").value;
  const language = $("#practice-language").value;
  const grade = $("#practice-grade").value;
  const requested = Number($("#practice-length").value);
  const words = selectPracticeWords(state.words, { difficulty, count: requested, language, grade });
  if (words.length < requested) {
    return showToast(`Only ${words.length} unique ${wordLanguageLabel(language)} words are available for this grade. Add words or choose a shorter session.`);
  }
  const usedOtherDifficulties = difficulty !== "any" && words.some(word => word.difficulty !== difficulty);
  practiceRun = { participantId: participant.id, words, index: 0, score: 0, answers: [], difficulty, language, grade };
  $("#practice-setup").classList.add("hidden");
  $("#practice-play").classList.remove("hidden");
  $("#practice-result").classList.add("hidden");
  renderPracticeQuestion();
  speakWord(words[0]);
  if (usedOtherDifficulties) {
    showToast(`Not enough ${difficulty} words for this session; other difficulty levels were included.`);
  }
}

function renderPracticeQuestion(feedback = "") {
  const word = practiceRun.words[practiceRun.index];
  if (!word) return finishPractice();
  const play = $("#practice-play");
  play.innerHTML = `<div class="question-card">
    <div class="question-counter">WORD ${practiceRun.index + 1} OF ${practiceRun.words.length}</div>
    <h2>Listen, think, spell.</h2><p>Type your best spelling below.</p>
    <button class="secondary-button hear-word-button" id="hear-practice-word" type="button">🔊 Hear ${wordLanguageLabel(getWordLanguage(word))} word aloud</button>
    <form id="answer-form"><input id="spelling-answer" type="text" dir="auto" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Type the spelling" required>
      ${feedback ? `<div class="feedback ${feedback.correct ? "correct" : "incorrect"}" role="status">${feedback.correct ? "Lovely work — that's correct!" : `Not quite. The correct spelling is <strong dir="auto">${escapeHtml(word.spelling)}</strong>.`}</div>` : ""}
      <div class="question-controls"><button class="primary-button" type="submit">${feedback ? (practiceRun.index + 1 === practiceRun.words.length ? "See my score" : "Next word") : "Check my spelling"} <span>→</span></button></div>
    </form></div>`;
  const input = $("#spelling-answer");
  input.focus();
  if (feedback) {
    input.value = practiceRun.answers[practiceRun.answers.length - 1].typed;
    input.disabled = true;
    $("#answer-form button").focus();
  }
  $("#hear-practice-word").addEventListener("click", () => speakWord(word));
  $("#answer-form").addEventListener("submit", event => {
    event.preventDefault();
    if (!feedback) {
      const typed = input.value.trim();
      if (!typed) return;
      const language = getWordLanguage(word);
      const correct = normalizeSpelling(typed, language) === normalizeSpelling(word.spelling, language);
      practiceRun.answers.push({ wordId: word.id, typed, correct });
      if (correct) practiceRun.score++;
      renderPracticeQuestion({ correct });
    } else {
      practiceRun.index++;
      renderPracticeQuestion();
      if (practiceRun.words[practiceRun.index]) speakWord(practiceRun.words[practiceRun.index]);
    }
  });
}

async function finishPractice() {
  const participant = state.participants.find(person => person.id === practiceRun.participantId);
  const session = {
    id: `PS-${Date.now()}`, ownerId: currentUser.id, participantId: participant.id, name: participant.name,
    score: practiceRun.score, total: practiceRun.words.length,
    difficulty: practiceRun.difficulty, language: practiceRun.language, grade: practiceRun.grade,
    date: new Date().toISOString()
  };
  const previousSessions = state.practiceSessions;
  state.practiceSessions = [session, ...previousSessions];
  if (!await persist()) {
    state.practiceSessions = previousSessions;
    practiceRun = null;
    renderPracticeView();
    return;
  }
  $("#practice-play").classList.add("hidden");
  const result = $("#practice-result");
  result.classList.remove("hidden");
  result.innerHTML = `<div class="result-card"><div class="result-icon">✦</div><h2>Look at you go, ${escapeHtml(participant.name.split(" ")[0])}!</h2><div class="result-score">${session.score}<span style="font-size:19px;color:#91a08e"> / ${session.total}</span></div><p>correct spellings this session</p><button class="primary-button" id="practice-again">Practice again <span>→</span></button></div>`;
  $("#practice-again").addEventListener("click", () => { practiceRun = null; renderPracticeView(); });
  renderPracticeHistory();
  renderOverview();
  practiceRun = null;
}

async function createCompetition(data) {
  if (!requireRole(["admin", "organizer"])) return;
  const previousCompetition = state.competition;
  state.competition = {
    id: `C-${Date.now()}`, title: data.title, grade: data.grade,
    difficulty: data.difficulty, language: data.language, status: "ready", round: 1, turnIndex: 0,
    entries: data.participantIds.map(participantId => ({ participantId, status: "active" })),
    attempts: [], usedWordIds: [], currentWordId: null, winnerId: null, placements: [],
    resolution: null, createdAt: new Date().toISOString()
  };
  if (!await persist()) {
    state.competition = previousCompetition;
    return;
  }
  renderCompetition();
  showToast("Competition created. Your rules are ready.");
}

function getCompetitionGradeFilter(gradeLabel) {
  const match = /^Grade ([1-9]|1[0-2])$/.exec(gradeLabel || "");
  return match ? match[1] : "any";
}

function getNextCompetitionWordLanguage(competition) {
  if (competition.language !== "mixed") return competition.language || "en";
  const counts = { en: 0, ar: 0 };
  competition.usedWordIds.forEach(wordId => {
    const word = state.words.find(item => item.id === wordId);
    if (word) counts[getWordLanguage(word)]++;
  });
  return counts.en <= counts.ar ? "en" : "ar";
}

function currentEntry() {
  const competition = state.competition;
  if (!competition || competition.status !== "live") return null;
  const active = competition.entries.filter(entry => entry.status === "active");
  return active[competition.turnIndex] || null;
}

function getCompetitionStandings(competition) {
  return competition.entries.map((entry, rosterIndex) => {
    const participantAttempts = competition.attempts.filter(attempt =>
      attempt.participantId === entry.participantId && (attempt.correct === true || attempt.correct === false)
    );
    const participant = state.participants.find(person => person.id === entry.participantId);
    const lastAttemptSequence = participantAttempts.reduce(
      (latest, attempt) => Math.max(latest, Number.isInteger(attempt.sequence) ? attempt.sequence : 0),
      0
    );
    return {
      participantId: entry.participantId,
      participantName: participant?.name || participantAttempts[0]?.participantName || entry.participantId,
      mistakes: participantAttempts.filter(attempt => attempt.correct === false).length,
      correct: participantAttempts.filter(attempt => attempt.correct === true).length,
      lastAttemptSequence,
      rosterIndex
    };
  }).sort((a, b) =>
    a.mistakes - b.mistakes ||
    b.correct - a.correct ||
    b.lastAttemptSequence - a.lastAttemptSequence ||
    a.rosterIndex - b.rosterIndex
  ).map((standing, index) => ({ ...standing, place: index + 1 }));
}

function placeLabel(place) {
  const lastTwoDigits = place % 100;
  const suffix = lastTwoDigits >= 11 && lastTwoDigits <= 13 ? "th"
    : place % 10 === 1 ? "st" : place % 10 === 2 ? "nd" : place % 10 === 3 ? "rd" : "th";
  return `${place}${suffix}`;
}

function completeCompetition(competition, declareWinner) {
  const standings = getCompetitionStandings(competition);
  const firstPlace = standings[0];
  competition.status = "complete";
  competition.currentWordId = null;
  competition.winnerId = declareWinner ? firstPlace?.participantId || null : null;
  competition.winnerName = declareWinner ? firstPlace?.participantName || null : null;
  competition.placements = standings.map(({ participantId, participantName, mistakes, correct, place }) => ({
    participantId, participantName, mistakes, correct, place
  }));
  competition.entries.forEach(entry => {
    const standing = competition.placements.find(item => item.participantId === entry.participantId);
    if (standing) entry.place = standing.place;
    if (declareWinner && entry.participantId === competition.winnerId) entry.status = "winner";
  });
  competition.resolution = declareWinner
    ? `${competition.winnerName} placed 1st with the fewest mistakes.`
    : "Competition ended early; no winner was declared.";
}

async function nextWord() {
  const competition = state.competition;
  const filters = {
    difficulty: competition.difficulty,
    count: 1,
    excludeIds: competition.usedWordIds,
    grade: getCompetitionGradeFilter(competition.grade)
  };
  let word = pickWords({ ...filters, language: getNextCompetitionWordLanguage(competition) })[0];
  if (!word && competition.language === "mixed") {
    word = pickWords({ ...filters, language: "mixed" })[0];
  }
  if (!word) {
    competition.currentWordId = null;
    if (!await persist()) return null;
    renderCompetition();
    return false;
  }
  competition.currentWordId = word.id;
  competition.usedWordIds.push(word.id);
  if (!await persist()) return null;
  renderCompetition();
  speakWord(word);
  return true;
}

async function startCompetition() {
  if (!requireRole(["admin", "organizer", "judge"])) return;
  const competition = state.competition;
  if (!competition || competition.status !== "ready") return;
  if (competition.entries.length < MIN_COMPETITION_PARTICIPANTS) {
    return showToast(`Choose at least ${MIN_COMPETITION_PARTICIPANTS} spellers to start.`);
  }
  const grade = getCompetitionGradeFilter(competition.grade);
  if (!state.words.some(word =>
    (competition.difficulty === "any" || word.difficulty === competition.difficulty) &&
    (competition.language === "mixed" || getWordLanguage(word) === (competition.language || "en")) &&
    (grade === "any" || String(word.grade) === grade)
  )) {
    return showToast(`There are no ${wordLanguageLabel(competition.language || "en")} words for this grade and difficulty. Ask an admin or organizer to add words before starting.`);
  }
  competition.status = "live";
  competition.round = 1;
  competition.turnIndex = 0;
  await nextWord();
}

async function recordCompetitionResult(correct) {
  if (!requireRole(["admin", "organizer", "judge"])) return;
  const competition = state.competition;
  const activeBeforeTurn = competition?.entries.filter(item => item.status === "active") || [];
  const currentTurnIndex = competition?.turnIndex ?? 0;
  const entry = currentEntry();
  const participant = state.participants.find(person => person.id === entry?.participantId);
  const word = state.words.find(item => item.id === competition?.currentWordId);
  if (!competition || !entry || !word || competition.attempts.some(attempt => attempt.correct !== null && attempt.round === competition.round && attempt.participantId === entry.participantId)) {
    return showToast("This turn is already recorded. The next speller is up.");
  }
  competition.attempts.push({
    id: `A-${Date.now()}`, participantId: participant.id, participantName: participant.name,
    wordId: word.id, word: word.spelling, language: getWordLanguage(word), round: competition.round, correct,
    sequence: competition.attempts.length + 1, date: new Date().toISOString()
  });
  if (!correct) entry.status = "eliminated";

  const activeEntries = competition.entries.filter(item => item.status === "active");
  if (activeEntries.length <= 1) {
    completeCompetition(competition, activeEntries.length === 1);
  } else {
    const stillToPlay = activeBeforeTurn.slice(currentTurnIndex + 1);
    if (stillToPlay.length) {
      competition.turnIndex = correct ? currentTurnIndex + 1 : currentTurnIndex;
    } else {
      competition.round++;
      competition.turnIndex = 0;
    }
  }
  competition.currentWordId = null;
  if (competition.status === "live") {
    await nextWord();
  } else {
    if (!await persist()) return;
    renderCompetition();
  }
  renderParticipants();
}

async function reuseWordsForCompetition() {
  if (!requireRole(["admin", "organizer", "judge"])) return;
  const competition = state.competition;
  if (!competition || competition.status !== "live") return;
  if (competition.currentWordId) return showToast("A word is already prepared for this turn.");
  const reuseFilters = {
    difficulty: competition.difficulty,
    count: 1,
    grade: getCompetitionGradeFilter(competition.grade)
  };
  const preferredLanguage = getNextCompetitionWordLanguage(competition);
  const word = pickWords({ ...reuseFilters, language: preferredLanguage })[0]
    || (competition.language === "mixed" ? pickWords({ ...reuseFilters, language: "mixed" })[0] : null);
  if (!word) return showToast("The word bank is empty. Add words or end this competition.");
  competition.currentWordId = word.id;
  competition.attempts.push({
    id: `AUD-${Date.now()}`, type: "word-pool-override", word: word.spelling,
    language: getWordLanguage(word),
    round: competition.round, participantId: currentEntry()?.participantId,
    participantName: state.participants.find(person => person.id === currentEntry()?.participantId)?.name,
    correct: null, sequence: competition.attempts.length + 1, date: new Date().toISOString()
  });
  if (!await persist()) return;
  renderCompetition();
  speakWord(word);
  showToast("Word reuse override logged in competition history.");
}

async function skipCompetitionWord() {
  if (!requireRole(["admin", "organizer", "judge"])) return;
  if (skipWordInProgress) return;
  const competition = state.competition;
  const entry = currentEntry();
  const word = state.words.find(item => item.id === competition?.currentWordId);
  if (!competition || competition.status !== "live" || !entry || !word) {
    return showToast("There is no current word to skip.");
  }

  skipWordInProgress = true;
  try {
    competition.attempts.push({
      id: `SKIP-${Date.now()}`, type: "word-skip", participantId: entry.participantId,
      participantName: state.participants.find(person => person.id === entry.participantId)?.name || entry.participantId,
      wordId: word.id, word: word.spelling, language: getWordLanguage(word), round: competition.round, correct: null,
      sequence: competition.attempts.length + 1, date: new Date().toISOString()
    });
    competition.currentWordId = null;
    const replacementReady = await nextWord();
    if (replacementReady === true) {
      showToast("Skipped word logged. A replacement is ready for the same speller.");
    } else if (replacementReady === false) {
      showToast("Skipped word logged. No unused words remain; reuse a word or end the competition safely.");
    }
  } finally {
    skipWordInProgress = false;
  }
}

function requestCompetitionEnd() {
  if (!requireRole(["admin", "organizer", "judge"])) return;
  const competition = state.competition;
  if (!competition || competition.status !== "live") return showToast("There is no live competition to end.");
  requestConfirmation(
    "End competition without a winner?",
    "This will safely stop the competition and save its current standings without declaring a winner.",
    "End competition",
    async () => {
      if (state.competition !== competition || competition.status !== "live") {
        return showToast("The competition is no longer live.");
      }
      completeCompetition(competition, false);
      if (!await persist()) return;
      renderCompetition();
    }
  );
}

function renderCompetition() {
  const root = $("#competition-root");
  const competition = state.competition;
  if (!competition) {
    if (currentUser?.role === "judge") {
      root.innerHTML = `<section class="panel setup-card"><span class="eyebrow">JUDGE'S DESK</span><h2 style="margin-top:8px">No competition is set up yet.</h2><p>Ask an administrator or organizer to create a competition. It will appear here when it is ready for judging.</p></section>`;
      return;
    }
    root.innerHTML = renderCompetitionSetup();
    $("#competition-form").addEventListener("submit", event => {
      event.preventDefault();
      if (!requireRole(["admin", "organizer"])) return;
      const participantIds = $$("#competition-participants input:checked").map(input => input.value);
      if (participantIds.length < MIN_COMPETITION_PARTICIPANTS) {
        return showToast(`Select at least ${MIN_COMPETITION_PARTICIPANTS} participants.`);
      }
      createCompetition({
        title: $("#competition-title").value.trim(),
        grade: $("#competition-grade").value,
        difficulty: $("#competition-difficulty").value,
        language: $("#competition-language").value,
        participantIds
      });
    });
    return;
  }
  if (competition.status === "ready") {
    root.innerHTML = renderReadyCompetition(competition);
    $("#begin-competition").addEventListener("click", startCompetition);
    $("#new-competition")?.addEventListener("click", resetCompetition);
    return;
  }
  if (competition.status === "live") {
    root.innerHTML = renderLiveCompetition(competition);
    $("#judge-correct")?.addEventListener("click", () => recordCompetitionResult(true));
    $("#judge-incorrect")?.addEventListener("click", () => recordCompetitionResult(false));
    $("#skip-word")?.addEventListener("click", skipCompetitionWord);
    $("#hear-competition-word")?.addEventListener("click", () => {
      const word = state.words.find(item => item.id === competition.currentWordId);
    if (word) speakWord(word);
    });
    $("#reuse-word")?.addEventListener("click", reuseWordsForCompetition);
    $("#end-without-winner")?.addEventListener("click", requestCompetitionEnd);
    $("#end-competition-safely")?.addEventListener("click", requestCompetitionEnd);
    return;
  }
  root.innerHTML = renderCompletedCompetition(competition);
  $("#new-competition")?.addEventListener("click", resetCompetition);
}

function renderCompetitionSetup() {
  const participants = state.participants.map(person =>
    `<label class="checkbox-row"><input type="checkbox" value="${escapeHtml(person.id)}" checked><span>${escapeHtml(person.name)}</span><small>Grade ${escapeHtml(person.grade)}</small></label>`
  ).join("");
  return `<div class="competition-setup">
    <section class="panel setup-card"><h2>Set up your bee</h2><p>Make the rules clear before the first word is called.</p>
      <form id="competition-form">
        <label>Competition title<input id="competition-title" required maxlength="60" placeholder="e.g. Friday Spelling Bee"></label>
        <label>Grade level<select id="competition-grade"><option>Mixed grades</option>${Array.from({ length: 12 }, (_, index) => index + 1).map(grade => `<option>Grade ${grade}</option>`).join("")}</select></label>
        <label>Word language<select id="competition-language"><option value="en">English</option><option value="ar">Arabic</option><option value="mixed">Mix English &amp; Arabic</option></select></label>
        <label>Word difficulty<select id="competition-difficulty"><option value="easy">Easy</option><option value="medium" selected>Medium</option><option value="hard">Hard</option><option value="any">All levels</option></select></label>
        <label>Choose spellers (minimum 2)</label><div class="checkbox-list" id="competition-participants">${participants || `<span>No participants yet. Add spellers first.</span>`}</div>
        <button class="primary-button" type="submit">Create competition <span>→</span></button>
      </form>
    </section>
    <aside class="panel rules-card"><span class="rule-number">01</span><h2>Rules everyone can count on.</h2><p>These competition rules are set before play starts and remain visible to the judge.</p>
      <ul><li>One incorrect answer eliminates a speller.</li><li>Every active speller gets one turn per round, in roster order.</li><li>A skipped word is logged and replaced for the same speller without penalty.</li><li>Words never repeat unless the judge logs a deliberate override.</li><li>The last remaining speller earns 1st place; there is no extra final word.</li><li>2nd and 3rd place are ranked by fewest mistakes, then most correct answers, then later elimination.</li></ul>
    </aside>
  </div>`;
}

function renderReadyCompetition(competition) {
  const language = competition.language || "en";
  return `<section class="panel setup-card"><div class="live-top"><div><span class="eyebrow">READY TO BEGIN</span><h2 style="margin-top:8px">${escapeHtml(competition.title)}</h2><p>${escapeHtml(competition.grade)} · ${wordLanguageLabel(language)} · ${escapeHtml(competition.difficulty)} words · ${competition.entries.length} spellers</p></div><span class="round-chip">NOT STARTED</span></div>
    <div class="rules-card" style="margin:15px 0;padding:16px"><strong style="font-size:10px">Documented rules</strong><ul><li>One miss eliminates. Spellers take one turn each round.</li><li>A skipped word is logged and replaced for the same speller without penalty.</li><li>The last remaining speller earns 1st place; no extra final word is asked.</li><li>2nd and 3rd place are ranked by fewest mistakes, then most correct answers, then later elimination.</li><li>No repeated words; a deliberate reuse requires a logged judge override.</li></ul></div>
    <div class="roster-list">${competition.entries.map(entry => { const person = state.participants.find(item => item.id === entry.participantId); return person ? `<div class="roster-row">${avatar(person)}<strong>${escapeHtml(person.name)}</strong><span>Grade ${escapeHtml(person.grade)}</span></div>` : ""; }).join("")}</div>
    <div style="display:flex;gap:8px;margin-top:18px"><button class="primary-button" id="begin-competition">Start competition <span>→</span></button>${["admin", "organizer"].includes(currentUser?.role) ? `<button class="secondary-button" id="new-competition">Cancel</button>` : ""}</div></section>`;
}

function renderLiveCompetition(competition) {
  const entry = currentEntry();
  const person = entry && state.participants.find(item => item.id === entry.participantId);
  const word = state.words.find(item => item.id === competition.currentWordId);
  const attempt = competition.attempts.find(item =>
    item.round === competition.round && item.participantId === entry?.participantId &&
    (item.correct === true || item.correct === false)
  );
  const needsNextWord = !word && !attempt;
  const wordPanel = word
    ? `<div class="judge-word"><div class="word-label">CURRENT WORD · JUDGE ONLY</div><div class="word-display" dir="${getWordLanguage(word) === "ar" ? "rtl" : "ltr"}">${escapeHtml(word.spelling)}</div><p>Pronounce the word for the speller. If needed, skip it for a replacement without penalty. The spelling is shown here for the judge, not in the student practice view.</p><div class="judge-controls"><button id="hear-competition-word" class="secondary-button" type="button">🔊 Hear ${wordLanguageLabel(getWordLanguage(word))} word aloud</button><button id="skip-word" class="secondary-button" type="button">Skip word (no penalty)</button></div><div class="judge-controls"><button id="judge-correct" class="primary-button correct-button">✓ Correct</button><button id="judge-incorrect" class="primary-button incorrect-button">✕ Incorrect</button></div></div>`
    : needsNextWord ? `<div class="exhausted-box"><strong>Word pool exhausted</strong>There are no unused ${wordLanguageLabel(competition.language || "en")} ${escapeHtml(competition.difficulty)} words left for ${escapeHtml(competition.grade)}. The judge may explicitly reuse a word (logged in history) or safely end without a winner.<div class="judge-controls"><button class="secondary-button" id="reuse-word">Log a word reuse</button><button class="secondary-button" id="end-without-winner">End without winner</button></div></div>` : "";
  const standings = getCompetitionStandings(competition).map(item => {
    const participant = state.participants.find(candidate => candidate.id === item.participantId);
    return participant ? `<div class="standing-row ${competition.entries.find(entryItem => entryItem.participantId === item.participantId)?.status !== "active" ? "eliminated" : ""}">${avatar(participant)}<strong>${placeLabel(item.place)} · ${escapeHtml(item.participantName)}</strong><small>${item.mistakes} ${item.mistakes === 1 ? "mistake" : "mistakes"} · ${item.correct} correct</small></div>` : "";
  }).join("");
  const attempts = competition.attempts.slice().reverse().slice(0, 8).map(item => {
    if (item.type === "word-pool-override") {
      return `<div class="attempt-row"><span>Judge override</span><small>R${item.round} · Reused ${wordLanguageLabel(item.language || "en")}: ${escapeHtml(item.word)}</small><span class="result-mark">↻</span></div>`;
    }
    if (item.type === "word-skip") {
      return `<div class="attempt-row"><span>${escapeHtml(item.participantName)}</span><small>R${item.round} · Skipped ${wordLanguageLabel(item.language || "en")}: ${escapeHtml(item.word)}</small><span class="result-mark">Skipped</span></div>`;
    }
    return `<div class="attempt-row"><span>${escapeHtml(item.participantName)}</span><small>R${item.round} · ${escapeHtml(item.word)}</small><span class="result-mark ${item.correct ? "yes" : "no"}">${item.correct ? "✓" : "✕"}</span></div>`;
  }).join("") || `<div class="attempt-row">No answers recorded yet.</div>`;
  return `<section class="panel competition-live"><div class="live-top"><div><span class="eyebrow">LIVE COMPETITION</span><h2 style="margin-top:8px">${escapeHtml(competition.title)}</h2><div class="competition-meta">${escapeHtml(competition.grade)} · ${wordLanguageLabel(competition.language || "en")} · ${escapeHtml(competition.difficulty)} words · One miss eliminates</div></div><span class="round-chip">ROUND ${competition.round}</span></div>
    <div class="turn-banner">${person ? `<div><small>UP NOW · PRONOUNCE FOR THE SPELLER</small><strong>${escapeHtml(person.name)}</strong></div>${avatar(person)}` : `<div><small>NO ACTIVE SPELLERS</small><strong>Competition complete</strong></div>`}</div>
    ${wordPanel}
    <div class="round-status">${competition.entries.filter(item => item.status === "active").length} active speller${competition.entries.filter(item => item.status === "active").length === 1 ? "" : "s"} · ${competition.usedWordIds.length} unique words used. Turns advance in roster order.</div>
    <div class="competition-columns"><div class="panel" style="padding:14px"><div class="panel-heading"><div><h2>Standings</h2><p>Current participant status</p></div></div>${standings}</div><div class="panel" style="padding:14px"><div class="panel-heading"><div><h2>Answer history</h2><p>Judge record · newest first</p></div></div>${attempts}</div></div>
    <div style="margin-top:13px"><button class="secondary-button" id="end-competition-safely">End competition safely</button></div></section>`;
}

function renderCompletedCompetition(competition) {
  const placements = Array.isArray(competition.placements) && competition.placements.length
    ? competition.placements
    : getCompetitionStandings(competition);
  const placementRows = placements.slice(0, 3).map(item =>
    `<tr><td>${placeLabel(item.place)} place</td><td>${escapeHtml(item.participantName)}</td><td>${item.mistakes}</td><td>${item.correct}</td></tr>`
  ).join("");
  const rows = competition.attempts.map(item => {
    if (item.type === "word-pool-override") {
      return `<tr><td>Judge override</td><td>Round ${item.round}</td><td dir="auto">${wordLanguageLabel(item.language || "en")}: ${escapeHtml(item.word)}</td><td>Word reuse logged</td></tr>`;
    }
    if (item.type === "word-skip") {
      return `<tr><td>${escapeHtml(item.participantName)}</td><td>Round ${item.round}</td><td dir="auto">${wordLanguageLabel(item.language || "en")}: ${escapeHtml(item.word)}</td><td>Skipped · no penalty</td></tr>`;
    }
    return `<tr><td>${escapeHtml(item.participantName)}</td><td>Round ${item.round}</td><td dir="auto">${wordLanguageLabel(item.language || "en")}: ${escapeHtml(item.word)}</td><td><span class="result-mark ${item.correct ? "yes" : "no"}">${item.correct ? "Correct" : "Incorrect"}</span></td></tr>`;
  }).join("");
  return `<section class="panel results-card"><div class="live-top"><div><span class="eyebrow">COMPETITION RESULTS</span><h2 style="margin-top:8px">${escapeHtml(competition.title)}</h2><p class="competition-meta">${escapeHtml(competition.grade)} · ${wordLanguageLabel(competition.language || "en")} · ${new Date(competition.createdAt).toLocaleDateString()}</p></div><span class="round-chip">COMPLETE</span></div>
    ${competition.winnerId ? `<p class="competition-resolution">${escapeHtml(competition.resolution)}</p>` : `<div class="exhausted-box"><strong>No winner declared</strong>${escapeHtml(competition.resolution || "Competition ended early.")}</div>`}
    <div class="panel-heading" style="margin:18px 0 10px"><div><h2>Final placements</h2><p>Fewest mistakes first; ties are broken by correct answers and then later elimination.</p></div></div>
    <div class="table-wrap"><table><thead><tr><th>PLACE</th><th>SPELLER</th><th>MISTAKES</th><th>CORRECT</th></tr></thead><tbody>${placementRows || `<tr><td colspan="4">No placements available.</td></tr>`}</tbody></table></div>
    <div class="panel-heading" style="margin:18px 0 10px"><div><h2>Saved answer history</h2><p>${competition.attempts.filter(item => item.correct !== null).length} official answers · saved to Supabase</p></div></div>
    <div class="table-wrap"><table><thead><tr><th>SPELLER</th><th>ROUND</th><th>WORD</th><th>RESULT</th></tr></thead><tbody>${rows || `<tr><td colspan="4">No official answers were recorded.</td></tr>`}</tbody></table></div>
    ${["admin", "organizer"].includes(currentUser?.role) ? `<div style="margin-top:18px"><button class="primary-button" id="new-competition">Create another competition <span>→</span></button></div>` : ""}</section>`;
}

async function resetCompetition() {
  if (!requireRole(["admin", "organizer"])) return;
  const previousCompetition = state.competition;
  state.competition = null;
  if (!await persist()) {
    state.competition = previousCompetition;
    return;
  }
  renderCompetition();
}

$$(".nav-item").forEach(button => button.addEventListener("click", () => navigate(button.dataset.view)));
$$("[data-go]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.go)));
$("#start-practice").addEventListener("click", startPractice);
$("#practice-participant").addEventListener("change", () => {
  const participant = state.participants.find(person => person.id === $("#practice-participant").value);
  if (participant && currentUser?.role !== "student") $("#practice-grade").value = participant.grade;
});
$("#open-add-participant").addEventListener("click", () => {
  if (requireRole(["admin", "organizer"])) $("#participant-dialog").showModal();
});
$("#cancel-participant").addEventListener("click", () => $("#participant-dialog").close());
$("#participant-form").addEventListener("submit", async event => {
  event.preventDefault();
  if (!requireRole(["admin", "organizer"])) return;
  const name = $("#new-name").value.trim();
  const grade = Number($("#new-grade").value);
  if (!name || !Number.isInteger(grade) || grade < 1 || grade > 12) return showToast("Enter a name and a grade from 1 to 12.");
  const id = `WW-${Math.floor(100 + Math.random() * 900)}-${Date.now().toString().slice(-3)}`;
  const color = Object.keys(palettes)[state.participants.length % Object.keys(palettes).length];
  const previousParticipants = state.participants;
  state.participants = [...previousParticipants, { id, name, grade: String(grade), color }];
  if (!await persist()) {
    state.participants = previousParticipants;
    return;
  }
  $("#participant-dialog").close();
  $("#participant-form").reset();
  renderParticipants();
  renderOverview();
  renderPracticeView();
  showToast(`${name} added to the roster.`);
});
$("#participant-table").addEventListener("click", event => {
  const button = event.target.closest("[data-remove-participant]");
  if (button) removeParticipant(button.dataset.removeParticipant);
});
$("#word-form").addEventListener("submit", addWord);
$("#word-table").addEventListener("click", event => {
  const button = event.target.closest("[data-remove-word]");
  if (button) removeWord(button.dataset.removeWord);
});
$("#refresh-account-list").addEventListener("click", loadAdminAccounts);
$("#refresh-student-list").addEventListener("click", loadSignedInStudents);
$("#signed-in-student-table").addEventListener("click", event => {
  const button = event.target.closest("[data-add-student-to-roster]");
  if (button) openStudentRosterDialog(button.dataset.addStudentToRoster);
});
$("#cancel-student-roster").addEventListener("click", () => $("#student-roster-dialog").close());
$("#close-student-roster").addEventListener("click", () => $("#student-roster-dialog").close());
$("#student-roster-dialog").addEventListener("close", () => {
  pendingStudentId = null;
  $("#student-roster-form").reset();
  $("#student-roster-submit").disabled = false;
});
$("#student-roster-form").addEventListener("submit", async event => {
  event.preventDefault();
  if (!requireRole(["admin", "organizer"])) return;
  const student = signedInStudents.find(item => item.user_id === pendingStudentId);
  if (!student) return showToast("Refresh the student list and try again.");
  await addSignedInStudentToRoster(student, Number($("#student-roster-grade").value));
});
$("#account-table").addEventListener("click", event => {
  const button = event.target.closest("[data-save-account-role]");
  if (button) requestAdminAccountRoleChange(button);
});
$("#confirmation-cancel").addEventListener("click", () => {
  confirmationAction = null;
  $("#confirmation-dialog").close();
});
$("#confirmation-dialog").addEventListener("cancel", () => {
  confirmationAction = null;
});
$("#confirmation-accept").addEventListener("click", () => {
  const action = confirmationAction;
  confirmationAction = null;
  $("#confirmation-dialog").close();
  if (action) action();
});
$("#reset-demo").addEventListener("click", async () => {
  if (!requireRole(["admin"])) return;
  if (!window.confirm("Restore the original fictional participants and word bank and clear competition results? Private practice histories are retained.")) return;
  const previousState = state;
  state = { ...freshState(), practiceSessions: previousState.practiceSessions };
  practiceRun = null;
  if (!await persist()) {
    state = previousState;
    return;
  }
  renderOverview();
  navigate(activeView);
  showToast("Demo data restored.");
});

$("#login-form").addEventListener("submit", event => {
  event.preventDefault();
  if (signUpMode) {
    const displayName = $("#signup-name").value.trim();
    if (!displayName) {
      $("#login-error").textContent = "Enter your display name to create an account.";
      return;
    }
    signUp($("#login-email").value, $("#login-password").value, displayName);
  } else {
    signIn($("#login-email").value, $("#login-password").value);
  }
});
$("#toggle-signup").addEventListener("click", () => {
  setSignUpMode(!signUpMode);
  $("#login-error").textContent = "";
  (signUpMode ? $("#signup-name") : $("#login-email")).focus();
});
resendConfirmationButton.addEventListener("click", resendConfirmation);
$("#sidebar-logout").addEventListener("click", signOut);
$("#top-logout").addEventListener("click", signOut);

renderCurrentDate();
setInterval(renderCurrentDate, 60_000);
initializeDatabase();
