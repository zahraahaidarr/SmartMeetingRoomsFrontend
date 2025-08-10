// Custom JavaScript for Smart Meeting Room System
// All functions are placeholders for future API integration

document.addEventListener("DOMContentLoaded", () => {
  // Initialize RTL toggle functionality
  initRTLToggle()

  // Initialize sidebar toggle functionality (only for pages with sidebar)
  if (document.querySelector(".sidebar")) {
    initSidebarToggle()
  }

  // Initialize page-specific functionality
  const currentPage = getCurrentPage()
  switch (currentPage) {
    case "login":
      initLoginPage()
      break
    case "register":
      initRegisterPage()
      break
    case "forgot-password":
      initForgotPasswordPage()
      break
    case "dashboard":
      initDashboard()
      break
    case "booking":
      initBookingPage()
      break
    case "active-meeting":
      initActiveMeeting()
      break
    case "minutes":
      initMinutesPage()
      break
    case "review":
      initReviewPage()
      break
    case "admin-rooms":
      initAdminPage()
      break
  }
})

function initSidebarToggle() {
  const toggleSidebarBtn = document.querySelector(".toggle-sidebar-btn")
  const body = document.body
  const sidebar = document.querySelector(".sidebar")

  if (toggleSidebarBtn) {
    toggleSidebarBtn.addEventListener("click", (e) => {
      e.preventDefault()
      e.stopPropagation()
      body.classList.toggle("toggle-sidebar")
      console.log("Sidebar toggled:", body.classList.contains("toggle-sidebar"))
    })
  }

  // Close sidebar when clicking outside on mobile
  document.addEventListener("click", (e) => {
    if (window.innerWidth < 1200) {
      const isClickInsideSidebar = sidebar && sidebar.contains(e.target)
      const isClickOnToggleBtn = toggleSidebarBtn && toggleSidebarBtn.contains(e.target)

      if (!isClickInsideSidebar && !isClickOnToggleBtn && !body.classList.contains("toggle-sidebar")) {
        body.classList.add("toggle-sidebar")
      }
    }
  })

  // Handle window resize
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1200) {
      // Desktop: sidebar visible by default
      body.classList.remove("toggle-sidebar")
    } else {
      // Mobile: sidebar hidden by default
      body.classList.add("toggle-sidebar")
    }
  })

  // Initialize sidebar state based on screen size
  if (window.innerWidth < 1200) {
    body.classList.add("toggle-sidebar")
  } else {
    body.classList.remove("toggle-sidebar")
  }
}

// Utility Functions
function getCurrentPage() {
  const path = window.location.pathname
  if (path.includes("pages-login")) return "login"
  if (path.includes("pages-register")) return "register"
  if (path.includes("pages-forgot-password")) return "forgot-password"
  if (path.includes("booking")) return "booking"
  if (path.includes("active-meeting")) return "active-meeting"
  if (path.includes("minutes")) return "minutes"
  if (path.includes("review")) return "review"
  if (path.includes("admin-rooms")) return "admin-rooms"
  return "dashboard"
}

function initRTLToggle() {
  const rtlToggleButtons = document.querySelectorAll("#btnToggleRTL")
  rtlToggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const html = document.documentElement
      const currentDir = html.getAttribute("dir")
      html.setAttribute("dir", currentDir === "rtl" ? "ltr" : "rtl")
    })
  })
}

// Login Page Functions
function initLoginPage() {
  const loginForm = document.getElementById("loginForm")
  const linkForgot = document.getElementById("linkForgot")

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault()
      if (this.checkValidity()) {
        login()
      }
      this.classList.add("was-validated")
    })
  }

  if (linkForgot) {
    linkForgot.addEventListener("click", (e) => {
      e.preventDefault()
      window.location.href = "pages-forgot-password.html"
    })
  }
}

function login() {
  const email = document.getElementById("loginEmail").value
  const password = document.getElementById("loginPassword").value
  const remember = document.getElementById("rememberMe").checked

  // Show loading state
  const btnLogin = document.getElementById("btnLogin")
  const originalText = btnLogin.innerHTML
  btnLogin.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Signing in...'
  btnLogin.disabled = true

  // TODO: Replace with actual API call
  console.log("Login attempt:", { email, password, remember })

  // Simulate API call
  setTimeout(() => {
    // TODO: Handle actual authentication
    localStorage.setItem("user", JSON.stringify({ email, name: "John Doe" }))
    window.location.href = "index.html"
  }, 1500)
}

// Register Page Functions
function initRegisterPage() {
  const registerForm = document.getElementById("registerForm")
  const passwordField = document.getElementById("registerPassword")
  const confirmPasswordField = document.getElementById("registerConfirmPassword")

  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault()

      // Check password match
      if (passwordField.value !== confirmPasswordField.value) {
        confirmPasswordField.setCustomValidity("Passwords do not match")
      } else {
        confirmPasswordField.setCustomValidity("")
      }

      if (this.checkValidity()) {
        register()
      }
      this.classList.add("was-validated")
    })
  }

  // Real-time password confirmation validation
  if (confirmPasswordField) {
    confirmPasswordField.addEventListener("input", function () {
      if (passwordField.value !== this.value) {
        this.setCustomValidity("Passwords do not match")
      } else {
        this.setCustomValidity("")
      }
    })
  }
}

function register() {
  const formData = {
    name: document.getElementById("registerName").value,
    email: document.getElementById("registerEmail").value,
    department: document.getElementById("registerDepartment").value,
    password: document.getElementById("registerPassword").value,
  }

  // Show loading state
  const btnRegister = document.getElementById("btnRegister")
  const originalText = btnRegister.innerHTML
  btnRegister.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Creating Account...'
  btnRegister.disabled = true

  // TODO: Replace with actual API call
  console.log("Registration attempt:", formData)

  // Simulate API call
  setTimeout(() => {
    // TODO: Handle actual registration
    alert("Account created successfully! Please login with your credentials.")
    window.location.href = "pages-login.html"
  }, 2000)
}

// Forgot Password Page Functions
function initForgotPasswordPage() {
  const forgotPasswordForm = document.getElementById("forgotPasswordForm")

  if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener("submit", function (e) {
      e.preventDefault()
      if (this.checkValidity()) {
        sendPasswordReset()
      }
      this.classList.add("was-validated")
    })
  }
}

function sendPasswordReset() {
  const email = document.getElementById("forgotEmail").value

  // Show loading state
  const btnSendReset = document.getElementById("btnSendReset")
  const originalText = btnSendReset.innerHTML
  btnSendReset.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Sending...'
  btnSendReset.disabled = true

  // TODO: Replace with actual API call
  console.log("Password reset request for:", email)

  // Simulate API call
  setTimeout(() => {
    // Hide form and show success message
    document.getElementById("forgotPasswordForm").style.display = "none"
    document.getElementById("resetSuccessMessage").classList.remove("d-none")

    // Reset button after 3 seconds
    setTimeout(() => {
      btnSendReset.innerHTML = originalText
      btnSendReset.disabled = false
    }, 3000)
  }, 1500)
}

// Dashboard Functions
function initDashboard() {
  const btnQuickSchedule = document.getElementById("btnQuickSchedule")
  const btnQuickJoin = document.getElementById("btnQuickJoin")
  const btnQuickMinutes = document.getElementById("btnQuickMinutes")

  if (btnQuickSchedule) {
    btnQuickSchedule.addEventListener("click", () => {
      window.location.href = "booking.html"
    })
  }

  if (btnQuickJoin) {
    btnQuickJoin.addEventListener("click", () => {
      window.location.href = "active-meeting.html"
    })
  }

  if (btnQuickMinutes) {
    btnQuickMinutes.addEventListener("click", () => {
      window.location.href = "minutes.html"
    })
  }

  // Load dashboard data
  loadUpcomingMeetings()

  // Initialize calendar placeholder
  // TODO: Initialize FullCalendar here
  // $('#calendarRooms').fullCalendar({ ... });
}

function loadUpcomingMeetings() {
  // TODO: Replace with actual API call
  console.log("Loading upcoming meetings...")

  // Placeholder for API call
  fetch("/api/meetings/upcoming")
    .then((response) => response.json())
    .then((data) => {
      // TODO: Populate table with actual data
      console.log("Upcoming meetings loaded:", data)
    })
    .catch((error) => {
      console.error("Error loading meetings:", error)
    })
}

// Booking Page Functions
function initBookingPage() {
  const bookingForm = document.getElementById("bookingForm")
  const btnBookNow = document.getElementById("btnBookNow")
  const btnCancel = document.getElementById("btnCancel")
  const meetingAttendees = document.getElementById("meetingAttendees")

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault()
      if (validateBooking()) {
        bookMeeting()
      }
    })
  }

  if (btnCancel) {
    btnCancel.addEventListener("click", () => {
      window.location.href = "index.html"
    })
  }

  if (meetingAttendees) {
    meetingAttendees.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        e.preventDefault()
        addAttendee(this.value)
        this.value = ""
      }
    })
  }

  // Load room options
  loadRoomOptions()
}

function addAttendee(email) {
  if (!email || !email.includes("@")) return

  const attendeePills = document.getElementById("attendeePills")
  const pill = document.createElement("span")
  pill.className = "badge bg-primary attendee-pill"
  pill.innerHTML = `
        ${email}
        <button type="button" class="btn-close btn-close-white ms-2" aria-label="Remove attendee"></button>
    `

  pill.querySelector(".btn-close").addEventListener("click", () => {
    pill.remove()
  })

  attendeePills.appendChild(pill)
}

function loadRoomOptions() {
  // TODO: Replace with actual API call
  console.log("Loading room options...")

  // Placeholder for API call
  fetch("/api/rooms")
    .then((response) => response.json())
    .then((data) => {
      // TODO: Populate room dropdown with actual data
      console.log("Room options loaded:", data)
    })
    .catch((error) => {
      console.error("Error loading rooms:", error)
    })
}

function validateBooking() {
  // TODO: Implement comprehensive validation
  const title = document.getElementById("meetingTitle").value
  const date = document.getElementById("meetingDate").value
  const room = document.getElementById("meetingRoom").value

  if (!title || !date || !room) {
    alert("Please fill in all required fields")
    return false
  }

  return true
}

function bookMeeting() {
  const formData = {
    title: document.getElementById("meetingTitle").value,
    date: document.getElementById("meetingDate").value,
    duration: document.getElementById("meetingDuration").value,
    room: document.getElementById("meetingRoom").value,
    recurring: document.getElementById("chkRecurring").checked,
    videoConf: document.getElementById("chkVideoConf").checked,
  }

  // TODO: Replace with actual API call
  console.log("Booking meeting:", formData)

  // Simulate API call
  fetch("/api/meetings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  })
    .then((response) => response.json())
    .then((data) => {
      // TODO: Handle successful booking
      alert("Meeting booked successfully!")
      window.location.href = "index.html"
    })
    .catch((error) => {
      console.error("Error booking meeting:", error)
      alert("Error booking meeting. Please try again.")
    })
}

// Active Meeting Functions
function initActiveMeeting() {
  const btnStartMeeting = document.getElementById("btnStartMeeting")
  const btnEndMeeting = document.getElementById("btnEndMeeting")
  const btnStartTimer = document.getElementById("btnStartTimer")
  const btnStopTimer = document.getElementById("btnStopTimer")
  const btnOpenMinutes = document.getElementById("btnOpenMinutes")
  const btnSendInvite = document.getElementById("btnSendInvite")

  if (btnStartMeeting) {
    btnStartMeeting.addEventListener("click", startMeeting)
  }

  if (btnEndMeeting) {
    btnEndMeeting.addEventListener("click", endMeeting)
  }

  if (btnStartTimer) {
    btnStartTimer.addEventListener("click", startTimer)
  }

  if (btnStopTimer) {
    btnStopTimer.addEventListener("click", stopTimer)
  }

  if (btnOpenMinutes) {
    btnOpenMinutes.addEventListener("click", () => {
      window.location.href = "minutes.html"
    })
  }

  if (btnSendInvite) {
    btnSendInvite.addEventListener("click", sendInvite)
  }
}

let meetingTimer = null
let timerSeconds = 0

function startMeeting() {
  // TODO: Replace with actual API call
  console.log("Starting meeting...")

  const statusBadge = document.getElementById("activeStatus")
  if (statusBadge) {
    statusBadge.textContent = "In Progress"
    statusBadge.className = "badge bg-success fs-6"
  }
}

function endMeeting() {
  // TODO: Replace with actual API call
  console.log("Ending meeting...")

  if (confirm("Are you sure you want to end the meeting?")) {
    const statusBadge = document.getElementById("activeStatus")
    if (statusBadge) {
      statusBadge.textContent = "Ended"
      statusBadge.className = "badge bg-secondary fs-6"
    }

    stopTimer()
  }
}

function startTimer() {
  if (meetingTimer) return

  meetingTimer = setInterval(() => {
    timerSeconds++
    updateTimerDisplay()
  }, 1000)
}

function stopTimer() {
  if (meetingTimer) {
    clearInterval(meetingTimer)
    meetingTimer = null
  }
}

function updateTimerDisplay() {
  const minutes = Math.floor(timerSeconds / 60)
  const seconds = timerSeconds % 60
  const display = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`

  const timerElement = document.getElementById("meetingTimer")
  if (timerElement) {
    timerElement.textContent = display
  }
}

function sendInvite() {
  const email = document.getElementById("inviteEmail").value
  const message = document.getElementById("inviteMessage").value

  if (!email) {
    alert("Please enter an email address")
    return
  }

  // TODO: Replace with actual API call
  console.log("Sending invite:", { email, message })

  // Simulate API call
  fetch("/api/meetings/invite", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, message }),
  })
    .then((response) => response.json())
    .then((data) => {
      alert("Invitation sent successfully!")
      // Close modal
      const modal = window.bootstrap.Modal.getInstance(document.getElementById("modalInvite"))
      modal.hide()
    })
    .catch((error) => {
      console.error("Error sending invite:", error)
      alert("Error sending invitation. Please try again.")
    })
}

// Minutes Page Functions
function initMinutesPage() {
  const btnAddAction = document.getElementById("btnAddAction")
  const btnSaveDraft = document.getElementById("btnSaveDraft")
  const btnFinalizeShare = document.getElementById("btnFinalizeShare")
  const fileAttachment = document.getElementById("fileAttachment")

  if (btnAddAction) {
    btnAddAction.addEventListener("click", addActionItem)
  }

  if (btnSaveDraft) {
    btnSaveDraft.addEventListener("click", () => saveDraft())
  }

  if (btnFinalizeShare) {
    btnFinalizeShare.addEventListener("click", finalizeMinutes)
  }

  if (fileAttachment) {
    fileAttachment.addEventListener("change", handleFileUpload)
  }
}

function addActionItem() {
  const desc = document.getElementById("actionDesc").value
  const assignee = document.getElementById("actionAssignee").value
  const due = document.getElementById("actionDue").value

  if (!desc || !assignee || !due) {
    alert("Please fill in all fields")
    return
  }

  // TODO: Replace with actual API call
  console.log("Adding action item:", { desc, assignee, due })

  // Add to table (placeholder)
  const tbody = document.querySelector("#tblActionItems tbody")
  const row = document.createElement("tr")
  row.innerHTML = `
        <td>${desc}</td>
        <td>${assignee}</td>
        <td>${due}</td>
        <td><span class="badge bg-warning">Pending</span></td>
        <td>
            <button class="btn btn-sm btn-outline-primary me-1" aria-label="Edit action item">
                <i class="bi bi-pencil"></i>
            </button>
            <button class="btn btn-sm btn-outline-danger" aria-label="Delete action item" onclick="removeActionItem(this)">
                <i class="bi bi-trash"></i>
            </button>
        </td>
    `

  tbody.appendChild(row)

  // Clear form
  document.getElementById("actionDesc").value = ""
  document.getElementById("actionAssignee").value = ""
  document.getElementById("actionDue").value = ""
}

function removeActionItem(button) {
  if (confirm("Are you sure you want to remove this action item?")) {
    button.closest("tr").remove()
  }
}

function saveDraft() {
  // TODO: Replace with actual API call
  console.log("Saving draft...")

  showToast("Draft saved successfully!")
}

function finalizeMinutes() {
  if (confirm("Are you sure you want to finalize and share these minutes?")) {
    // TODO: Replace with actual API call
    console.log("Finalizing minutes...")

    showToast("Minutes finalized and shared!")
  }
}

function handleFileUpload(event) {
  const files = event.target.files
  const listAttachments = document.getElementById("listAttachments")

  Array.from(files).forEach((file) => {
    const fileItem = document.createElement("div")
    fileItem.className = "d-flex justify-content-between align-items-center mb-2"
    fileItem.innerHTML = `
            <div>
                <i class="bi bi-file-earmark text-primary me-2"></i>
                <span>${file.name}</span>
            </div>
            <button class="btn btn-sm btn-outline-danger" aria-label="Remove attachment">
                <i class="bi bi-x"></i>
            </button>
        `

    fileItem.querySelector("button").addEventListener("click", () => {
      fileItem.remove()
    })

    listAttachments.appendChild(fileItem)
  })
}

// Review Page Functions
function initReviewPage() {
  const btnApplyFilters = document.getElementById("btnApplyFilters")
  const btnClearFilters = document.getElementById("btnClearFilters")

  if (btnApplyFilters) {
    btnApplyFilters.addEventListener("click", applyFilters)
  }

  if (btnClearFilters) {
    btnClearFilters.addEventListener("click", clearFilters)
  }

  // Add export button listeners
  document.querySelectorAll('[id^="btnExportPdf-"]').forEach((button) => {
    button.addEventListener("click", (e) => {
      const id = e.target.closest("button").id.split("-")[1]
      exportMinutes(id, "pdf")
    })
  })

  document.querySelectorAll('[id^="btnExportDoc-"]').forEach((button) => {
    button.addEventListener("click", (e) => {
      const id = e.target.closest("button").id.split("-")[1]
      exportMinutes(id, "doc")
    })
  })

  // Load initial data
  loadPastMeetings()
}

function applyFilters() {
  const filters = {
    from: document.getElementById("filterFrom").value,
    to: document.getElementById("filterTo").value,
    keyword: document.getElementById("filterKeyword").value,
    attendee: document.getElementById("filterAttendee").value,
  }

  loadPastMeetings(filters)
}

function clearFilters() {
  document.getElementById("filterFrom").value = ""
  document.getElementById("filterTo").value = ""
  document.getElementById("filterKeyword").value = ""
  document.getElementById("filterAttendee").value = ""

  loadPastMeetings()
}

function loadPastMeetings(filters = {}) {
  // TODO: Replace with actual API call
  console.log("Loading past meetings with filters:", filters)

  // Placeholder for API call
  fetch("/api/meetings/past", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(filters),
  })
    .then((response) => response.json())
    .then((data) => {
      // TODO: Populate table with actual data
      console.log("Past meetings loaded:", data)
    })
    .catch((error) => {
      console.error("Error loading past meetings:", error)
    })
}

function exportMinutes(id, type) {
  // TODO: Replace with actual API call
  console.log(`Exporting minutes ${id} as ${type}`)

  // Simulate file download
  const link = document.createElement("a")
  link.href = `/api/meetings/${id}/export/${type}`
  link.download = `meeting-${id}.${type}`
  link.click()
}

// Admin Page Functions
function initAdminPage() {
  const btnSaveRoom = document.getElementById("btnSaveRoom")
  const btnCancelRoom = document.getElementById("btnCancelRoom")

  if (btnSaveRoom) {
    btnSaveRoom.addEventListener("click", saveRoom)
  }

  if (btnCancelRoom) {
    btnCancelRoom.addEventListener("click", () => {
      const modal = window.bootstrap.Modal.getInstance(document.getElementById("modalRoom"))
      modal.hide()
    })
  }

  // Add delete button listeners
  document.querySelectorAll("#tblRooms .btn-outline-danger").forEach((button) => {
    button.addEventListener("click", (e) => {
      const row = e.target.closest("tr")
      const roomName = row.cells[0].textContent
      if (confirm(`Are you sure you want to delete ${roomName}?`)) {
        deleteRoom(roomName)
      }
    })
  })

  // Load rooms data
  loadRooms()

  // Initialize chart placeholder
  // TODO: Initialize Chart.js here
  // new Chart(document.getElementById('chartRoomUsage'), { ... });
}

function loadRooms() {
  // TODO: Replace with actual API call
  console.log("Loading rooms...")

  // Placeholder for API call
  fetch("/api/admin/rooms")
    .then((response) => response.json())
    .then((data) => {
      // TODO: Populate table with actual data
      console.log("Rooms loaded:", data)
    })
    .catch((error) => {
      console.error("Error loading rooms:", error)
    })
}

function saveRoom() {
  const roomData = {
    name: document.getElementById("roomName").value,
    capacity: document.getElementById("roomCapacity").value,
    equipment: Array.from(document.querySelectorAll("#roomEquipment input:checked")).map((cb) => cb.value),
    status: document.getElementById("roomStatus").value,
  }

  if (!roomData.name || !roomData.capacity || !roomData.status) {
    alert("Please fill in all required fields")
    return
  }

  // TODO: Replace with actual API call
  console.log("Saving room:", roomData)

  // Simulate API call
  fetch("/api/admin/rooms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(roomData),
  })
    .then((response) => response.json())
    .then((data) => {
      alert("Room saved successfully!")
      const modal = window.bootstrap.Modal.getInstance(document.getElementById("modalRoom"))
      modal.hide()
      loadRooms() // Refresh the table
    })
    .catch((error) => {
      console.error("Error saving room:", error)
      alert("Error saving room. Please try again.")
    })
}

function deleteRoom(roomName) {
  // TODO: Replace with actual API call
  console.log("Deleting room:", roomName)

  // Simulate API call
  fetch(`/api/admin/rooms/${encodeURIComponent(roomName)}`, {
    method: "DELETE",
  })
    .then((response) => response.json())
    .then((data) => {
      alert("Room deleted successfully!")
      loadRooms() // Refresh the table
    })
    .catch((error) => {
      console.error("Error deleting room:", error)
      alert("Error deleting room. Please try again.")
    })
}

// Utility Functions
function showToast(message) {
  const toastElement = document.getElementById("saveToast")
  if (toastElement) {
    const toastBody = toastElement.querySelector(".toast-body")
    if (toastBody) {
      toastBody.textContent = message
    }

    const toast = new window.bootstrap.Toast(toastElement)
    toast.show()
  }
}

// Global error handler
window.addEventListener("error", (e) => {
  console.error("Global error:", e.error)
  // TODO: Implement proper error reporting
})

// Service worker registration (for future PWA support)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    // TODO: Register service worker when ready
    // navigator.serviceWorker.register('/sw.js');
  })
}
