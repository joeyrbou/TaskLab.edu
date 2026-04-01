const STORAGE_KEY = "studysphere-data-v1";
const USERS_KEY = "studysphere-users-v1";
const SESSION_KEY = "studysphere-session-v1";
const AUDIT_KEY = "studysphere-audit-v1";
const ADMIN_EMAIL = "joebou31@madawaskaschools.org";
const ADMIN_NAME = "Joey Boucher";
const ADMIN_PASSWORD = "3383";

const demoData = {
  homework: [
    {
      id: crypto.randomUUID(),
      title: "Algebra worksheet",
      subject: "Math",
      dueDate: getRelativeDate(0),
      priority: "High",
      notes: "Complete problems 1-15 and check graphing steps.",
      completed: false
    },
    {
      id: crypto.randomUUID(),
      title: "Read chapter 4",
      subject: "History",
      dueDate: getRelativeDate(2),
      priority: "Medium",
      notes: "Write three notes about the main causes of the conflict.",
      completed: false
    }
  ],
  projects: [
    {
      id: crypto.randomUUID(),
      title: "Eco Bottle Filter",
      author: "Maya",
      topic: "Science",
      description: "A recycled-material water filter project with test results and improvement notes.",
      link: "https://example.com",
      need: "Looking for presentation feedback"
    }
  ],
  helpPosts: [
    {
      id: crypto.randomUUID(),
      title: "How do I start my essay outline?",
      details: "I know my topic, but I need help organizing my introduction and body points."
    }
  ],
  notes: [
    {
      id: crypto.randomUUID(),
      text: "Remember to study vocabulary for 15 minutes before English class."
    }
  ],
  planner: [
    {
      id: crypto.randomUUID(),
      day: "Monday",
      time: "4:00 PM - 5:00 PM",
      task: "Finish math practice and review wrong answers."
    }
  ],
  communityPosts: [
    {
      id: crypto.randomUUID(),
      name: "Avery",
      project: "Recycling Awareness Poster",
      category: "Art",
      description: "Created a poster campaign for school recycling bins and shared it with classmates.",
      link: "https://example.com",
      points: 10
    },
    {
      id: crypto.randomUUID(),
      name: "Noah",
      project: "Mini Volcano Demo",
      category: "Science",
      description: "Built a volcano model and explained the chemical reaction during presentation day.",
      link: "",
      points: 15
    }
  ],
  goals: [
    {
      id: crypto.randomUUID(),
      text: "Finish all homework before 8:00 PM this week."
    }
  ],
  announcements: [
    {
      id: crypto.randomUUID(),
      text: "Bring reading logs tomorrow."
    }
  ],
  groups: [
    {
      id: crypto.randomUUID(),
      name: "Math Masters",
      subject: "Algebra"
    }
  ],
  studyTipIndex: 0
};

const studyTips = [
  "Break big assignments into 20-minute chunks so starting feels easier.",
  "Review your hardest subject first while your energy is highest.",
  "Teach a concept out loud to check if you truly understand it.",
  "Finish one small task before checking your phone again."
];

const checklistItems = [
  "Check what is due next and choose your top priority.",
  "Set a timer and study with no notifications.",
  "Write one question to ask a teacher or classmate.",
  "Review mistakes before starting new practice."
];

const state = structuredClone(demoData);
let currentFilter = "all";
let focusSeconds = 25 * 60;
let timerInterval = null;
let authMode = "signup";
let activeUser = null;
let selectedAdminUserId = null;

const authShell = document.getElementById("authShell");
const appShell = document.getElementById("appShell");
const authForm = document.getElementById("authForm");
const authName = document.getElementById("authName");
const authMessage = document.getElementById("authMessage");
const authSubmit = document.getElementById("authSubmit");
const googlePlaceholderBtn = document.getElementById("googlePlaceholderBtn");
const homeworkForm = document.getElementById("homeworkForm");
const projectForm = document.getElementById("projectForm");
const helpForm = document.getElementById("helpForm");
const notesForm = document.getElementById("notesForm");
const plannerForm = document.getElementById("plannerForm");
const communityForm = document.getElementById("communityForm");
const goalForm = document.getElementById("goalForm");
const announcementForm = document.getElementById("announcementForm");
const groupForm = document.getElementById("groupForm");
const homeworkList = document.getElementById("homeworkList");
const projectList = document.getElementById("projectList");
const helpList = document.getElementById("helpList");
const notesList = document.getElementById("notesList");
const plannerList = document.getElementById("plannerList");
const resourceList = document.getElementById("resourceList");
const communityList = document.getElementById("communityList");
const leaderboardList = document.getElementById("leaderboardList");
const goalList = document.getElementById("goalList");
const announcementList = document.getElementById("announcementList");
const groupList = document.getElementById("groupList");
const homeworkSummary = document.getElementById("homeworkSummary");
const completionBadge = document.getElementById("completionBadge");
const dueTodayCount = document.getElementById("dueTodayCount");
const upcomingCount = document.getElementById("upcomingCount");
const projectsCount = document.getElementById("projectsCount");
const streakCount = document.getElementById("streakCount");
const communityCount = document.getElementById("communityCount");
const groupCount = document.getElementById("groupCount");
const timerReadout = document.getElementById("timerReadout");
const startFocusBtn = document.getElementById("startFocusBtn");
const refreshTipBtn = document.getElementById("refreshTipBtn");
const studyGoalText = document.getElementById("studyGoalText");
const clearDataBtn = document.getElementById("clearDataBtn");
const logoutBtn = document.getElementById("logoutBtn");
const studyChecklist = document.getElementById("studyChecklist");
const plannerCount = document.getElementById("plannerCount");
const leaderboardTop = document.getElementById("leaderboardTop");
const activeUserLabel = document.getElementById("activeUserLabel");
const adminPanel = document.getElementById("adminPanel");
const adminUserDirectory = document.getElementById("adminUserDirectory");
const adminUserCount = document.getElementById("adminUserCount");
const adminAdminCount = document.getElementById("adminAdminCount");
const adminAuditCount = document.getElementById("adminAuditCount");
const adminSelectedLabel = document.getElementById("adminSelectedLabel");
const adminProfileForm = document.getElementById("adminProfileForm");
const adminUserName = document.getElementById("adminUserName");
const adminUserEmail = document.getElementById("adminUserEmail");
const adminUserRole = document.getElementById("adminUserRole");
const adminProfileMessage = document.getElementById("adminProfileMessage");
const adminDataSection = document.getElementById("adminDataSection");
const adminDataEditor = document.getElementById("adminDataEditor");
const adminLoadSectionBtn = document.getElementById("adminLoadSectionBtn");
const adminSaveDataBtn = document.getElementById("adminSaveDataBtn");
const adminResetUserBtn = document.getElementById("adminResetUserBtn");
const adminRestoreDemoBtn = document.getElementById("adminRestoreDemoBtn");
const adminDataMessage = document.getElementById("adminDataMessage");
const adminAnnouncementForm = document.getElementById("adminAnnouncementForm");
const adminBroadcastMessage = document.getElementById("adminBroadcastMessage");
const adminAuditLog = document.getElementById("adminAuditLog");
const adminRefreshBtn = document.getElementById("adminRefreshBtn");
const adminBadge = document.getElementById("adminBadge");

document.querySelectorAll("[data-auth-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    authMode = button.dataset.authMode;
    document.querySelectorAll("[data-auth-mode]").forEach((chip) => chip.classList.remove("active"));
    button.classList.add("active");
    authName.parentElement.style.display = authMode === "signup" ? "grid" : "none";
    authSubmit.textContent = authMode === "signup" ? "Create account" : "Log in";
    authMessage.textContent = authMode === "signup"
      ? "Create a student account saved on this device."
      : "Log in to open your saved dashboard.";
  });
});

authForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(authForm);
  const name = formData.get("name").toString().trim();
  const email = formData.get("email").toString().trim().toLowerCase();
  const password = formData.get("password").toString();
  const users = loadUsers();

  if (authMode === "signup") {
    if (!name) {
      authMessage.textContent = "Please add your name to create an account.";
      return;
    }

    if (users.some((user) => user.email === email)) {
      authMessage.textContent = "That email already has an account. Switch to log in.";
      return;
    }

    const newUser = normalizeUserRecord({
      id: crypto.randomUUID(),
      name,
      email,
      password
    });

    users.push(newUser);
    saveUsers(users);
    startSession(newUser);
    authForm.reset();
    authMessage.textContent = "";
    return;
  }

  const matchedUser = users.find((user) => user.email === email && user.password === password);
  if (!matchedUser) {
    authMessage.textContent = "That email or password does not match.";
    return;
  }

  startSession(matchedUser);
  authForm.reset();
  authMessage.textContent = "";
});

googlePlaceholderBtn.addEventListener("click", () => {
  authMessage.textContent = "Real Google sign-in needs a hosted app and Google OAuth setup. I can add that next if you want to publish this online.";
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((chip) => chip.classList.remove("active"));
    button.classList.add("active");
    renderHomework();
  });
});

homeworkForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(homeworkForm);
  state.homework.unshift({
    id: crypto.randomUUID(),
    title: formData.get("title").toString().trim(),
    subject: formData.get("subject").toString().trim(),
    dueDate: formData.get("dueDate").toString(),
    priority: formData.get("priority").toString(),
    notes: formData.get("notes").toString().trim(),
    completed: false
  });

  homeworkForm.reset();
  persistAndRender();
});

projectForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(projectForm);
  state.projects.unshift({
    id: crypto.randomUUID(),
    title: formData.get("title").toString().trim(),
    author: formData.get("author").toString().trim(),
    topic: formData.get("topic").toString().trim(),
    description: formData.get("description").toString().trim(),
    link: formData.get("link").toString().trim(),
    need: formData.get("need").toString().trim()
  });

  projectForm.reset();
  persistAndRender();
});

helpForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(helpForm);
  state.helpPosts.unshift({
    id: crypto.randomUUID(),
    title: formData.get("title").toString().trim(),
    details: formData.get("details").toString().trim()
  });

  helpForm.reset();
  persistAndRender();
});

notesForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(notesForm);
  state.notes.unshift({
    id: crypto.randomUUID(),
    text: formData.get("note").toString().trim()
  });

  notesForm.reset();
  persistAndRender();
});

plannerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(plannerForm);
  state.planner.unshift({
    id: crypto.randomUUID(),
    day: formData.get("day").toString(),
    time: formData.get("time").toString().trim(),
    task: formData.get("task").toString().trim()
  });

  plannerForm.reset();
  persistAndRender();
});

communityForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(communityForm);
  state.communityPosts.unshift({
    id: crypto.randomUUID(),
    name: formData.get("name").toString().trim(),
    project: formData.get("project").toString().trim(),
    category: formData.get("category").toString().trim(),
    description: formData.get("description").toString().trim(),
    link: formData.get("link").toString().trim(),
    points: Number(formData.get("points"))
  });

  communityForm.reset();
  persistAndRender();
});

goalForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(goalForm);
  state.goals.unshift({
    id: crypto.randomUUID(),
    text: formData.get("goal").toString().trim()
  });

  goalForm.reset();
  persistAndRender();
});

announcementForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(announcementForm);
  state.announcements.unshift({
    id: crypto.randomUUID(),
    text: formData.get("announcement").toString().trim()
  });

  announcementForm.reset();
  persistAndRender();
});

groupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(groupForm);
  state.groups.unshift({
    id: crypto.randomUUID(),
    name: formData.get("name").toString().trim(),
    subject: formData.get("subject").toString().trim()
  });

  groupForm.reset();
  persistAndRender();
});

adminProfileForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!isAdmin()) {
    return;
  }

  const selectedUser = getSelectedAdminUser();
  if (!selectedUser) {
    adminProfileMessage.textContent = "Choose a user first.";
    return;
  }

  const users = loadUsers();
  const duplicateEmail = users.some((user) => user.id !== selectedUser.id && user.email === adminUserEmail.value.trim().toLowerCase());
  if (duplicateEmail) {
    adminProfileMessage.textContent = "That email is already being used by another account.";
    return;
  }

  const updatedUser = normalizeUserRecord({
    ...selectedUser,
    name: adminUserName.value.trim(),
    email: adminUserEmail.value.trim().toLowerCase(),
    role: adminUserRole.value
  });

  const updatedUsers = users.map((user) => user.id === selectedUser.id ? updatedUser : user);
  saveUsers(updatedUsers);

  if (activeUser && activeUser.id === updatedUser.id) {
    activeUser = updatedUser;
  }

  appendAudit("Profile updated", updatedUser.email, `Role: ${updatedUser.role}`);
  adminProfileMessage.textContent = `Saved profile for ${updatedUser.name}.`;
  renderAdminPanel();
  updateActiveUserLabel();
});

adminLoadSectionBtn.addEventListener("click", () => {
  if (!isAdmin()) {
    return;
  }
  loadSelectedAdminSection();
});

adminDataSection.addEventListener("change", () => {
  if (!isAdmin()) {
    return;
  }
  loadSelectedAdminSection();
});

adminSaveDataBtn.addEventListener("click", () => {
  if (!isAdmin()) {
    return;
  }

  const selectedUser = getSelectedAdminUser();
  if (!selectedUser) {
    adminDataMessage.textContent = "Choose a user first.";
    return;
  }

  try {
    const parsed = JSON.parse(adminDataEditor.value);
    if (adminDataSection.value === "fullProfile") {
      saveStateForUser(selectedUser.id, sanitizeStoredState(parsed));
    } else {
      const nextState = loadStateForUser(selectedUser.id);
      nextState[adminDataSection.value] = parsed;
      saveStateForUser(selectedUser.id, sanitizeStoredState(nextState));
    }

    if (activeUser && activeUser.id === selectedUser.id) {
      replaceState(loadStateForUser(selectedUser.id));
      renderAll();
    }

    appendAudit("Data edited", selectedUser.email, `Section: ${adminDataSection.value}`);
    adminDataMessage.textContent = `Saved ${adminDataSection.value} for ${selectedUser.name}.`;
    renderAdminPanel();
  } catch {
    adminDataMessage.textContent = "That JSON could not be saved. Please check the format.";
  }
});

adminResetUserBtn.addEventListener("click", () => {
  if (!isAdmin()) {
    return;
  }

  const selectedUser = getSelectedAdminUser();
  if (!selectedUser) {
    adminDataMessage.textContent = "Choose a user first.";
    return;
  }

  saveStateForUser(selectedUser.id, structuredClone(demoData));
  if (activeUser && activeUser.id === selectedUser.id) {
    replaceState(loadStateForUser(selectedUser.id));
    renderAll();
  }

  appendAudit("User data reset", selectedUser.email, "Reset to clean demo data.");
  loadSelectedAdminSection();
  adminDataMessage.textContent = `Reset data for ${selectedUser.name}.`;
});

adminRestoreDemoBtn.addEventListener("click", () => {
  if (!isAdmin()) {
    return;
  }

  const selectedUser = getSelectedAdminUser();
  if (!selectedUser) {
    adminDataMessage.textContent = "Choose a user first.";
    return;
  }

  const demoState = structuredClone(demoData);
  saveStateForUser(selectedUser.id, demoState);
  if (activeUser && activeUser.id === selectedUser.id) {
    replaceState(demoState);
    renderAll();
  }

  appendAudit("Demo data restored", selectedUser.email, "Restored starter content.");
  loadSelectedAdminSection();
  adminDataMessage.textContent = `Restored demo content for ${selectedUser.name}.`;
});

adminAnnouncementForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!isAdmin()) {
    return;
  }

  const formData = new FormData(adminAnnouncementForm);
  const announcement = formData.get("announcement").toString().trim();
  const users = loadUsers();

  users.forEach((user) => {
    const userState = loadStateForUser(user.id);
    userState.announcements.unshift({
      id: crypto.randomUUID(),
      text: announcement
    });
    saveStateForUser(user.id, userState);
  });

  if (activeUser) {
    replaceState(loadStateForUser(activeUser.id));
    renderAll();
  }

  appendAudit("Broadcast announcement", "All users", announcement);
  adminAnnouncementForm.reset();
  adminBroadcastMessage.textContent = `Sent to ${users.length} account(s).`;
  renderAdminPanel();
});

adminRefreshBtn.addEventListener("click", () => {
  if (!isAdmin()) {
    return;
  }
  renderAdminPanel();
  adminBroadcastMessage.textContent = "Admin data refreshed.";
});

startFocusBtn.addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    startFocusBtn.textContent = "Resume sprint";
    return;
  }

  startFocusBtn.textContent = "Pause sprint";
  timerInterval = window.setInterval(() => {
    focusSeconds -= 1;

    if (focusSeconds <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      focusSeconds = 25 * 60;
      startFocusBtn.textContent = "Start another sprint";
      window.alert("Nice work! Your focus sprint is complete.");
    }

    renderTimer();
  }, 1000);
});

refreshTipBtn.addEventListener("click", () => {
  state.studyTipIndex = (state.studyTipIndex + 1) % studyTips.length;
  persistState();
  renderStudyTools();
});

clearDataBtn.addEventListener("click", () => {
  if (!activeUser) {
    return;
  }
  localStorage.removeItem(getUserStorageKey(activeUser.id));
  replaceState(structuredClone(demoData));
  focusSeconds = 25 * 60;
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  startFocusBtn.textContent = "Start 25-minute sprint";
  document.getElementById("hwDueDate").value = getRelativeDate(0);
  persistAndRender();
});

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem(SESSION_KEY);
  activeUser = null;
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  focusSeconds = 25 * 60;
  showAuthScreen();
});

function persistAndRender() {
  persistState();
  renderAll();
}

function persistState() {
  if (!activeUser) {
    return;
  }
  saveStateForUser(activeUser.id, state);
}

function loadState() {
  if (!activeUser) {
    return structuredClone(demoData);
  }

  return loadStateForUser(activeUser.id);
}

function loadStateForUser(userId) {
  const saved = localStorage.getItem(getUserStorageKey(userId));
  if (!saved) {
    return structuredClone(demoData);
  }

  try {
    const parsed = JSON.parse(saved);
    return sanitizeStoredState(parsed);
  } catch {
    return structuredClone(demoData);
  }
}

function loadUsers() {
  const saved = localStorage.getItem(USERS_KEY);
  if (!saved) {
    const seededUsers = ensureAdminAccount([]);
    saveUsers(seededUsers);
    return seededUsers;
  }

  try {
    const parsedUsers = JSON.parse(saved);
    const normalizedUsers = ensureAdminAccount(normalizeUsers(parsedUsers));
    if (JSON.stringify(parsedUsers) !== JSON.stringify(normalizedUsers)) {
      saveUsers(normalizedUsers);
    }
    return normalizedUsers;
  } catch {
    const seededUsers = ensureAdminAccount([]);
    saveUsers(seededUsers);
    return seededUsers;
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(normalizeUsers(users)));
}

function getUserStorageKey(userId) {
  return `${STORAGE_KEY}-${userId}`;
}

function saveStateForUser(userId, nextState) {
  localStorage.setItem(getUserStorageKey(userId), JSON.stringify(sanitizeStoredState(nextState)));
}

function sanitizeStoredState(parsed) {
  return {
    homework: Array.isArray(parsed.homework) ? parsed.homework : structuredClone(demoData.homework),
    projects: Array.isArray(parsed.projects) ? parsed.projects : structuredClone(demoData.projects),
    helpPosts: Array.isArray(parsed.helpPosts) ? parsed.helpPosts : structuredClone(demoData.helpPosts),
    notes: Array.isArray(parsed.notes) ? parsed.notes : structuredClone(demoData.notes),
    planner: Array.isArray(parsed.planner) ? parsed.planner : structuredClone(demoData.planner),
    communityPosts: Array.isArray(parsed.communityPosts) ? parsed.communityPosts : structuredClone(demoData.communityPosts),
    goals: Array.isArray(parsed.goals) ? parsed.goals : structuredClone(demoData.goals),
    announcements: Array.isArray(parsed.announcements) ? parsed.announcements : structuredClone(demoData.announcements),
    groups: Array.isArray(parsed.groups) ? parsed.groups : structuredClone(demoData.groups),
    studyTipIndex: Number.isInteger(parsed.studyTipIndex) ? parsed.studyTipIndex : 0
  };
}

function normalizeUserRecord(user) {
  const normalized = {
    ...user,
    email: user.email.trim().toLowerCase()
  };

  if (normalized.email === ADMIN_EMAIL) {
    normalized.name = ADMIN_NAME;
    normalized.role = "admin";
  } else {
    normalized.name = normalized.name || "Student";
    normalized.role = normalized.role === "admin" ? "admin" : "student";
  }

  return normalized;
}

function normalizeUsers(users) {
  const normalizedUsers = Array.isArray(users) ? users.map(normalizeUserRecord) : [];
  const deduped = [];
  const seen = new Set();

  normalizedUsers.forEach((user) => {
    if (seen.has(user.id)) {
      return;
    }
    seen.add(user.id);
    deduped.push(user);
  });

  return deduped;
}

function ensureAdminAccount(users) {
  const nextUsers = [...users];
  const existingAdmin = nextUsers.find((user) => user.email === ADMIN_EMAIL);

  if (existingAdmin) {
    existingAdmin.name = ADMIN_NAME;
    existingAdmin.role = "admin";
    existingAdmin.password = ADMIN_PASSWORD;
    return normalizeUsers(nextUsers);
  }

  nextUsers.push({
    id: crypto.randomUUID(),
    name: ADMIN_NAME,
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    role: "admin"
  });

  return normalizeUsers(nextUsers);
}

function startSession(user) {
  activeUser = normalizeUserRecord(user);
  localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
  replaceState(loadState());
  showAppScreen();
}

function replaceState(nextState) {
  Object.keys(state).forEach((key) => delete state[key]);
  Object.assign(state, nextState);
}

function showAuthScreen() {
  authShell.classList.remove("app-hidden");
  appShell.classList.add("app-hidden");
  adminPanel.classList.add("app-hidden");
  activeUserLabel.textContent = "";
  authSubmit.textContent = authMode === "signup" ? "Create account" : "Log in";
  document.getElementById("hwDueDate").value = getRelativeDate(0);
}

function showAppScreen() {
  authShell.classList.add("app-hidden");
  appShell.classList.remove("app-hidden");
  updateActiveUserLabel();
  document.getElementById("hwDueDate").value = getRelativeDate(0);
  renderAll();
}

function restoreSession() {
  const saved = localStorage.getItem(SESSION_KEY);
  if (!saved) {
    showAuthScreen();
    return;
  }

  try {
    const session = JSON.parse(saved);
    const user = loadUsers().find((entry) => entry.id === session.userId);
    if (!user) {
      showAuthScreen();
      return;
    }

    startSession(user);
  } catch {
    showAuthScreen();
  }
}

function renderAll() {
  renderHomework();
  renderProjects();
  renderHelpPosts();
  renderNotes();
  renderPlanner();
  renderCommunityBoard();
  renderStudyTools();
  renderResources();
  renderGoals();
  renderAnnouncements();
  renderGroups();
  renderStats();
  renderTimer();
  renderAdminPanel();
}

function renderHomework() {
  homeworkList.innerHTML = "";

  const filteredHomework = state.homework.filter((item) => {
    if (currentFilter === "open") {
      return !item.completed;
    }
    if (currentFilter === "completed") {
      return item.completed;
    }
    return true;
  });

  if (filteredHomework.length === 0) {
    homeworkList.innerHTML = '<div class="empty-state">No homework in this view yet. Add one above to get started.</div>';
  } else {
    const template = document.getElementById("homeworkItemTemplate");

    filteredHomework
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
      .forEach((item) => {
        const fragment = template.content.cloneNode(true);
        const card = fragment.querySelector(".task-card");
        const title = fragment.querySelector(".task-title");
        const meta = fragment.querySelector(".task-meta");
        const notes = fragment.querySelector(".task-notes");
        const priorityBadge = fragment.querySelector(".priority-badge");
        const toggleButton = fragment.querySelector(".toggle-complete");
        const deleteButton = fragment.querySelector(".delete-task");

        title.textContent = item.title;
        meta.textContent = `${item.subject} - Due ${formatDate(item.dueDate)}`;
        notes.textContent = item.notes || "No extra notes added.";
        priorityBadge.textContent = item.priority;
        priorityBadge.classList.add(`priority-${item.priority.toLowerCase()}`);
        toggleButton.textContent = item.completed ? "Mark as open" : "Mark complete";

        if (item.completed) {
          card.classList.add("completed");
        }

        toggleButton.addEventListener("click", () => {
          item.completed = !item.completed;
          persistAndRender();
        });

        deleteButton.addEventListener("click", () => {
          state.homework = state.homework.filter((entry) => entry.id !== item.id);
          persistAndRender();
        });

        homeworkList.appendChild(fragment);
      });
  }

  const completedCount = state.homework.filter((item) => item.completed).length;
  completionBadge.textContent = `${completedCount} completed`;
  homeworkSummary.textContent = `${state.homework.length} total assignments across all subjects.`;
}

function renderProjects() {
  projectList.innerHTML = "";

  if (state.projects.length === 0) {
    projectList.innerHTML = '<div class="empty-state">Projects you share will appear here so classmates can explore them.</div>';
    return;
  }

  const template = document.getElementById("projectCardTemplate");
  state.projects.forEach((project) => {
    const fragment = template.content.cloneNode(true);
    fragment.querySelector(".project-title").textContent = project.title;
    fragment.querySelector(".project-meta").textContent = `By ${project.author}`;
    fragment.querySelector(".project-topic").textContent = project.topic;
    fragment.querySelector(".project-description").textContent = project.description;

    const projectNeed = fragment.querySelector(".project-need");
    projectNeed.textContent = project.need ? `Needs: ${project.need}` : "Open to feedback and encouragement.";

    const link = fragment.querySelector(".project-link");
    if (project.link) {
      link.href = project.link;
      link.textContent = "Open resource";
    } else {
      link.removeAttribute("href");
      link.textContent = "No link added";
      link.removeAttribute("target");
    }

    projectList.appendChild(fragment);
  });
}

function renderHelpPosts() {
  helpList.innerHTML = "";

  state.helpPosts.slice(0, 4).forEach((post) => {
    const postCard = document.createElement("article");
    const title = document.createElement("h4");
    const body = document.createElement("p");
    title.textContent = post.title;
    body.textContent = post.details || "This student is looking for advice from classmates.";
    postCard.append(title, body);
    helpList.appendChild(postCard);
  });
}

function renderNotes() {
  notesList.innerHTML = "";

  if (state.notes.length === 0) {
    notesList.innerHTML = '<div class="empty-state">Saved notes will show up here for quick review.</div>';
    return;
  }

  state.notes.slice(0, 4).forEach((note) => {
    const noteCard = document.createElement("article");
    const body = document.createElement("p");
    body.textContent = note.text;
    noteCard.appendChild(body);
    notesList.appendChild(noteCard);
  });
}

function renderPlanner() {
  plannerList.innerHTML = "";

  if (state.planner.length === 0) {
    plannerList.innerHTML = '<div class="empty-state">Add a study plan to map out your week.</div>';
    plannerCount.textContent = "0 plans";
    return;
  }

  const order = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const template = document.getElementById("plannerCardTemplate");

  state.planner
    .slice()
    .sort((a, b) => order.indexOf(a.day) - order.indexOf(b.day))
    .forEach((plan) => {
      const fragment = template.content.cloneNode(true);
      fragment.querySelector(".planner-day").textContent = plan.day;
      fragment.querySelector(".planner-time").textContent = plan.time;
      fragment.querySelector(".planner-task").textContent = plan.task;

      fragment.querySelector(".delete-plan").addEventListener("click", () => {
        state.planner = state.planner.filter((entry) => entry.id !== plan.id);
        persistAndRender();
      });

      plannerList.appendChild(fragment);
    });

  plannerCount.textContent = `${state.planner.length} plans`;
}

function renderResources() {
  resourceList.innerHTML = "";

  const resources = [
    {
      title: "Essay writing tips",
      description: "Build a thesis, outline your points, and revise for clarity.",
      link: "https://owl.purdue.edu",
      topic: "Writing"
    },
    {
      title: "Math practice space",
      description: "Use extra practice and worked examples when homework feels stuck.",
      link: "https://www.khanacademy.org",
      topic: "Math"
    },
    {
      title: "Science project ideas",
      description: "Explore project inspiration for fairs, labs, and classroom builds.",
      link: "https://www.sciencebuddies.org",
      topic: "Science"
    }
  ];

  resources.forEach((resource) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const topic = document.createElement("span");
    topic.className = "project-topic";
    topic.textContent = resource.topic;

    const title = document.createElement("h4");
    title.className = "project-title";
    title.textContent = resource.title;

    const description = document.createElement("p");
    description.className = "project-description";
    description.textContent = resource.description;

    const link = document.createElement("a");
    link.className = "project-link";
    link.href = resource.link;
    link.target = "_blank";
    link.rel = "noreferrer noopener";
    link.textContent = "Visit resource";

    card.append(topic, title, description, link);
    resourceList.appendChild(card);
  });
}

function renderCommunityBoard() {
  communityList.innerHTML = "";
  leaderboardList.innerHTML = "";

  if (state.communityPosts.length === 0) {
    communityList.innerHTML = '<div class="empty-state">Community project posts will appear here.</div>';
  } else {
    const template = document.getElementById("communityCardTemplate");
    state.communityPosts.forEach((post) => {
      const fragment = template.content.cloneNode(true);
      fragment.querySelector(".community-project").textContent = post.project;
      fragment.querySelector(".community-meta").textContent = `${post.name} shared this project`;
      fragment.querySelector(".community-category").textContent = post.category;
      fragment.querySelector(".community-description").textContent = post.description;
      fragment.querySelector(".community-points").textContent = `${post.points} leaderboard points`;

      const link = fragment.querySelector(".community-link");
      if (post.link) {
        link.href = post.link;
        link.textContent = "Open project";
      } else {
        link.removeAttribute("href");
        link.removeAttribute("target");
        link.textContent = "No link added";
      }

      communityList.appendChild(fragment);
    });
  }

  const totals = new Map();
  state.communityPosts.forEach((post) => {
    const current = totals.get(post.name) || { points: 0, posts: 0 };
    current.points += post.points;
    current.posts += 1;
    totals.set(post.name, current);
  });

  const leaderboard = Array.from(totals.entries())
    .map(([name, stats]) => ({ name, points: stats.points, posts: stats.posts }))
    .sort((a, b) => b.points - a.points);

  if (leaderboard.length === 0) {
    leaderboardList.innerHTML = '<div class="empty-state">Post to the board to start the leaderboard.</div>';
    leaderboardTop.textContent = "Top student";
    return;
  }

  leaderboard.slice(0, 6).forEach((entry, index) => {
    const item = document.createElement("article");
    item.className = "leaderboard-item";

    const left = document.createElement("div");
    const rank = document.createElement("strong");
    const meta = document.createElement("p");
    rank.textContent = `#${index + 1} ${entry.name}`;
    meta.textContent = `${entry.posts} project posts`;
    left.append(rank, meta);

    const score = document.createElement("span");
    score.textContent = `${entry.points} pts`;

    item.append(left, score);
    leaderboardList.appendChild(item);
  });

  leaderboardTop.textContent = `${leaderboard[0].name} leads`;
}

function renderGoals() {
  goalList.innerHTML = "";

  state.goals.slice(0, 5).forEach((goal) => {
    const card = document.createElement("article");
    const text = document.createElement("p");
    text.textContent = goal.text;
    card.appendChild(text);
    goalList.appendChild(card);
  });
}

function renderAnnouncements() {
  announcementList.innerHTML = "";

  state.announcements.slice(0, 5).forEach((announcement) => {
    const card = document.createElement("article");
    const text = document.createElement("p");
    text.textContent = announcement.text;
    card.appendChild(text);
    announcementList.appendChild(card);
  });
}

function renderGroups() {
  groupList.innerHTML = "";

  state.groups.slice(0, 5).forEach((group) => {
    const card = document.createElement("article");
    const title = document.createElement("h4");
    const text = document.createElement("p");
    title.textContent = group.name;
    text.textContent = `Subject: ${group.subject}`;
    card.append(title, text);
    groupList.appendChild(card);
  });
}

function renderStudyTools() {
  studyGoalText.textContent = studyTips[state.studyTipIndex];
  studyChecklist.innerHTML = "";

  checklistItems.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    studyChecklist.appendChild(listItem);
  });
}

function renderStats() {
  const today = getRelativeDate(0);
  const dueToday = state.homework.filter((item) => item.dueDate === today && !item.completed).length;
  const upcoming = state.homework.filter((item) => !item.completed).length;
  const completed = state.homework.filter((item) => item.completed).length;

  dueTodayCount.textContent = dueToday;
  upcomingCount.textContent = upcoming;
  projectsCount.textContent = state.projects.length;
  streakCount.textContent = completed;
  communityCount.textContent = state.communityPosts.length;
  groupCount.textContent = state.groups.length;
}

function renderAdminPanel() {
  if (!isAdmin()) {
    adminPanel.classList.add("app-hidden");
    return;
  }

  adminPanel.classList.remove("app-hidden");
  adminBadge.textContent = `${ADMIN_NAME} admin tools`;

  const users = loadUsers();
  const audits = loadAuditLog();
  const selectedUser = pickSelectedAdminUser(users);

  adminUserCount.textContent = String(users.length);
  adminAdminCount.textContent = String(users.filter((user) => user.role === "admin").length);
  adminAuditCount.textContent = String(audits.length);
  adminSelectedLabel.textContent = selectedUser ? selectedUser.name : "None";

  renderAdminDirectory(users, selectedUser);
  renderAdminProfile(selectedUser);
  renderAdminAuditLog(audits);
  loadSelectedAdminSection();
}

function renderAdminDirectory(users, selectedUser) {
  adminUserDirectory.innerHTML = "";

  if (users.length === 0) {
    adminUserDirectory.innerHTML = '<div class="empty-state">No users have signed up yet.</div>';
    return;
  }

  users.forEach((user) => {
    const card = document.createElement("article");
    card.className = "directory-item";

    const left = document.createElement("div");
    const name = document.createElement("strong");
    const meta = document.createElement("p");
    name.textContent = user.name;
    meta.textContent = `${user.email} - ${user.role}`;
    left.append(name, meta);

    const button = document.createElement("button");
    button.className = user.id === selectedUser?.id ? "primary-button" : "ghost-button";
    button.type = "button";
    button.textContent = user.id === selectedUser?.id ? "Selected" : "Manage";
    button.addEventListener("click", () => {
      selectedAdminUserId = user.id;
      adminProfileMessage.textContent = "";
      adminDataMessage.textContent = "";
      renderAdminPanel();
    });

    card.append(left, button);
    adminUserDirectory.appendChild(card);
  });
}

function renderAdminProfile(selectedUser) {
  if (!selectedUser) {
    adminUserName.value = "";
    adminUserEmail.value = "";
    adminUserRole.value = "student";
    adminUserEmail.disabled = false;
    adminUserRole.disabled = false;
    return;
  }

  adminUserName.value = selectedUser.name;
  adminUserEmail.value = selectedUser.email;
  adminUserRole.value = selectedUser.role;
  adminUserEmail.disabled = selectedUser.email === ADMIN_EMAIL;
  adminUserRole.disabled = selectedUser.email === ADMIN_EMAIL;
}

function loadSelectedAdminSection() {
  if (!isAdmin()) {
    return;
  }

  const selectedUser = getSelectedAdminUser();
  if (!selectedUser) {
    adminDataEditor.value = "";
    return;
  }

  const selectedState = loadStateForUser(selectedUser.id);
  const section = adminDataSection.value;
  const data = section === "fullProfile" ? selectedState : selectedState[section];
  adminDataEditor.value = JSON.stringify(data, null, 2);
}

function renderAdminAuditLog(audits) {
  adminAuditLog.innerHTML = "";

  if (audits.length === 0) {
    adminAuditLog.innerHTML = '<div class="empty-state">Admin changes will appear here.</div>';
    return;
  }

  audits
    .slice()
    .reverse()
    .slice(0, 8)
    .forEach((entry) => {
      const card = document.createElement("article");
      const title = document.createElement("h4");
      const detail = document.createElement("p");
      const meta = document.createElement("p");
      title.textContent = `${entry.action} - ${entry.target}`;
      detail.textContent = entry.detail;
      meta.textContent = `${entry.actor} - ${entry.time}`;
      card.append(title, detail, meta);
      adminAuditLog.appendChild(card);
    });
}

function updateActiveUserLabel() {
  if (!activeUser) {
    activeUserLabel.textContent = "";
    return;
  }

  activeUserLabel.textContent = activeUser.role === "admin"
    ? `Signed in: ${activeUser.name} (Admin)`
    : `Signed in: ${activeUser.name}`;
}

function isAdmin() {
  return Boolean(activeUser && activeUser.role === "admin");
}

function pickSelectedAdminUser(users) {
  if (users.length === 0) {
    selectedAdminUserId = null;
    return null;
  }

  const currentSelection = users.find((user) => user.id === selectedAdminUserId);
  if (currentSelection) {
    return currentSelection;
  }

  selectedAdminUserId = users[0].id;
  return users[0];
}

function getSelectedAdminUser() {
  return loadUsers().find((user) => user.id === selectedAdminUserId) || null;
}

function loadAuditLog() {
  const saved = localStorage.getItem(AUDIT_KEY);
  if (!saved) {
    return [];
  }

  try {
    return JSON.parse(saved);
  } catch {
    return [];
  }
}

function appendAudit(action, target, detail) {
  const audits = loadAuditLog();
  audits.push({
    id: crypto.randomUUID(),
    actor: activeUser ? activeUser.email : "Unknown admin",
    action,
    target,
    detail,
    time: new Date().toLocaleString("en-US")
  });
  localStorage.setItem(AUDIT_KEY, JSON.stringify(audits));
}

function renderTimer() {
  const minutes = String(Math.floor(focusSeconds / 60)).padStart(2, "0");
  const seconds = String(focusSeconds % 60).padStart(2, "0");
  timerReadout.textContent = `${minutes}:${seconds}`;
}

function getRelativeDate(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().split("T")[0];
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${dateString}T00:00:00`));
}

restoreSession();
