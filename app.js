/* =====================================================
   ATHLEOSPHERE PRO — MAIN CONTROLLER
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ================= GLOBAL VARIABLES & SELECTORS ================= */
    const authScreen = document.getElementById("authScreen");
    const authCard = document.getElementById("authCard");
    const showSignup = document.getElementById("showSignup");
    const showLogin = document.getElementById("showLogin");
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const appContainer = document.getElementById("app");
    const logoutBtn = document.getElementById("logoutBtn");

    // Dashboard Selectors
    const dashTraining = document.getElementById("dash-training");
    const barTraining = document.getElementById("bar-training");
    const dashRecovery = document.getElementById("dash-recovery");
    const barRecovery = document.getElementById("bar-recovery");
    const dashNutrition = document.getElementById("dash-nutrition");
    const dashOpps = document.getElementById("dash-opps");
    const systemInsight = document.getElementById("systemInsight");
    const opportunityList = document.getElementById("opportunityList");

    /* ================= 1. AUTHENTICATION LOGIC ================= */

    // Toggle Flip
    if(showSignup) showSignup.addEventListener("click", () => authCard.classList.add("flip"));
    if(showLogin) showLogin.addEventListener("click", () => authCard.classList.remove("flip"));

    // Signup Handler
    if(signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const user = {
                name: document.getElementById("signupName").value,
                email: document.getElementById("signupEmail").value,
                password: document.getElementById("signupPassword").value
            };
            localStorage.setItem("athleosphereUser", JSON.stringify(user));
            alert("Profile Initialized. Please Login.");
            authCard.classList.remove("flip");
        });
    }

    // Login Handler
    if(loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const storedUser = JSON.parse(localStorage.getItem("athleosphereUser"));
            const emailInput = document.getElementById("loginEmail").value;
            const passInput = document.getElementById("loginPassword").value;
            
            // Simple validation
            if(storedUser && emailInput === storedUser.email && passInput === storedUser.password) {
                launchApp(storedUser);
            } else {
                alert("Access Denied: Invalid Credentials");
            }
        });
    }

    // Auto Login & Date Setup
    // Set Date
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateDisplay = document.getElementById("dateDisplay");
    if(dateDisplay) dateDisplay.innerText = new Date().toLocaleDateString("en-US", dateOptions);

    // Check Local Storage
    const storedUser = JSON.parse(localStorage.getItem("athleosphereUser"));
    if (storedUser) launchApp(storedUser);

    function launchApp(user) {
        authScreen.style.opacity = "0";
        setTimeout(() => {
            authScreen.style.display = "none";
            appContainer.classList.remove("app-hidden");
            appContainer.style.opacity = "1";
        }, 600);
        
        // Update User Avatar Names
        const avatars = document.querySelectorAll(".avatar, .avatar-large, .scout-avatar");
        avatars.forEach(av => {
            av.innerText = user.name.charAt(0).toUpperCase();
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            // Optional: localStorage.removeItem("athleosphereUser"); // Uncomment to force login every time
            appContainer.style.opacity = "0";
            setTimeout(() => {
                appContainer.classList.add("app-hidden");
                authScreen.style.display = "flex";
                authScreen.style.opacity = "1";
                loginForm.reset();
                authCard.classList.remove("flip");
            }, 500);
        });
    }

    /* ================= 2. NAVIGATION ================= */
    const navItems = document.querySelectorAll(".nav-item");
    const views = document.querySelectorAll(".view");

    navItems.forEach(btn => {
        btn.addEventListener("click", () => {
            // Prevent interference with the Coach View toggle button
            if (btn.id === "coachToggleBtn") return;

            navItems.forEach(b => b.classList.remove("active"));
            views.forEach(v => v.classList.remove("active"));
            btn.classList.add("active");
            
            const viewId = btn.dataset.view;
            const targetView = document.getElementById("view-" + viewId);
            if(targetView) targetView.classList.add("active");

            // Deactivate Coach mode styling if navigating away normally
            const viewCoach = document.getElementById("view-coach");
            if(viewCoach) viewCoach.classList.remove("active");
        });
    });

    /* ================= 3. CHART.JS INITIALIZATION ================= */
    let perfChart;
    let radarChart; 
    const chartCanvas = document.getElementById('performanceChart');

    // 3a. Performance Trend Line Chart
    if (chartCanvas) {
        const ctx = chartCanvas.getContext('2d');
        
        // Gradient for chart
        let gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.5)');
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)');

        perfChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Performance',
                    data: [65, 59, 80, 81, 56, 55, 40],
                    borderColor: '#3b82f6',
                    backgroundColor: gradient,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: "#fff"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { 
                        grid: { color: 'rgba(255,255,255,0.05)' }, 
                        ticks: { color: '#9ca3af' },
                        suggestedMax: 100 
                    },
                    x: { 
                        grid: { display: false }, 
                        ticks: { color: '#9ca3af' } 
                    }
                }
            }
        });
    }

    // 3b. Radar Chart
    const radarCtx = document.getElementById('radarChart');
    if (radarCtx) {
        radarChart = new Chart(radarCtx, {
            type: 'radar',
            data: {
                labels: ['Speed', 'Strength', 'Stamina', 'Recovery', 'Agility'],
                datasets: [{
                    label: 'Current Form',
                    data: [95, 88, 90, 75, 82],
                    backgroundColor: 'rgba(59, 130, 246, 0.2)', // Blue tint
                    borderColor: 'rgba(59, 130, 246, 1)',
                    pointBackgroundColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(255,255,255,0.1)' },
                        grid: { color: 'rgba(255,255,255,0.1)' },
                        pointLabels: { color: '#aaa', font: { size: 12 } },
                        ticks: { display: false, min: 0, max: 100 }
                    }
                },
                plugins: { legend: { display: false } }
            }
        });
    }

    /* ================= 3.5. LOAD SAVED DATA & UPDATE CHARTS ================= */

    let rawData = localStorage.getItem('playerData'); 
    let cleanStats;

    try {
        if (rawData) {
            cleanStats = JSON.parse(atob(rawData));
        } else {
            throw new Error("No data found in storage.");
        }
    } catch (error) {
        console.warn("Decoding failed, using default stats.", error);
        // Default stats
        cleanStats = { speed: 95, strength: 88, stamina: 90, recovery: 75, agility: 82 }; 
    }

    if (radarChart) {
        radarChart.data.datasets[0].data = [
            cleanStats.speed, 
            cleanStats.strength, 
            cleanStats.stamina, 
            cleanStats.recovery, 
            cleanStats.agility
        ];
        radarChart.update();
    }


    /* ================= 4. FORM HANDLING & DATA SYNC ================= */

    // PERFORMANCE FORM
    const perfForm = document.getElementById("performanceForm");
    if (perfForm) {
        perfForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const trainingVal = parseInt(document.getElementById("pTraining").value);
            const recoveryVal = parseInt(document.getElementById("pRecovery").value);

            // A. Update Dashboard Text & Bars
            if(dashTraining) dashTraining.innerText = trainingVal + "%";
            if(dashRecovery) dashRecovery.innerText = recoveryVal + "%";
            if(barTraining) barTraining.style.width = trainingVal + "%";
            if(barRecovery) barRecovery.style.width = recoveryVal + "%";

            // B. Update Line Chart
            if (perfChart) {
                const data = perfChart.data.datasets[0].data;
                data.shift(); // Remove oldest
                data.push(trainingVal); // Add new
                perfChart.update();
            }

            // C. UPDATE RADAR CHART
            if (radarChart) {
                radarChart.data.datasets[0].data[1] = trainingVal; 
                radarChart.data.datasets[0].data[3] = recoveryVal; 
                radarChart.update();

                // D. SAVE TO STORAGE
                const currentRadarStats = {
                    speed: radarChart.data.datasets[0].data[0],
                    strength: trainingVal,
                    stamina: radarChart.data.datasets[0].data[2],
                    recovery: recoveryVal,
                    agility: radarChart.data.datasets[0].data[4]
                };
                
                localStorage.setItem('playerData', btoa(JSON.stringify(currentRadarStats)));
            }

            // E. Update Scout Card
            const cardStr = document.getElementById("cardStr");
            const cardRec = document.getElementById("cardRec");
            if(cardStr) cardStr.innerText = trainingVal;
            if(cardRec) cardRec.innerText = recoveryVal;

            // F. Update Intelligence Engine
            updateEngine(trainingVal, recoveryVal, null);
            
            alert("Performance synced: Engine, Radar & AI data updated!");
        });
    }

    // NUTRITION FORM
    const nutForm = document.getElementById("nutritionForm");
    if(nutForm) {
        nutForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const protein = parseInt(document.getElementById("nProtein").value);
            
            if(dashNutrition) {
                if(protein > 150) {
                    dashNutrition.innerText = "Optimal";
                    dashNutrition.style.color = "var(--accent-green)";
                } else {
                    dashNutrition.innerText = "Low";
                    dashNutrition.style.color = "var(--accent-orange)";
                }
            }

            updateEngine(null, null, protein);
            alert("Macro data logged successfully.");
        });
    }

    /* ================= 5. UPGRADED INTELLIGENCE ENGINE ================= */
    let currentTraining = 0;
    let currentRecovery = 0;
    let currentProtein = 0;

    // Connect new DOM elements
    const riskScoreEl = document.getElementById("injuryRiskScore");
    const riskTextEl = document.getElementById("injuryRiskText");
    const recsListEl = document.getElementById("smartRecsList");
    const scholarshipScoreEl = document.getElementById("scholarshipScore");

    function updateEngine(t, r, p) {
        if(t) currentTraining = t;
        if(r) currentRecovery = r;
        if(p) currentProtein = p;

        // --- 1. LEGACY INSIGHT LOGIC ---
        if(systemInsight) {
            if(currentTraining > currentRecovery + 20) {
                systemInsight.innerHTML = `<span style="color:var(--danger)">Warning:</span> Overtraining detected. Injury risk elevated. Prioritize sleep.`;
            } else if (currentRecovery > 80 && currentTraining > 80) {
                systemInsight.innerHTML = `<span style="color:var(--accent-green)">Peak State:</span> You are in the optimal zone. Go for a PR today.`;
            } else {
                systemInsight.innerText = "Status Normal. Continue logging data to refine AI predictions.";
            }
        }

        // --- 2. OPPORTUNITY MATCHER ---
        if(opportunityList) {
            opportunityList.innerHTML = "";
            let matches = 0;

            if(currentRecovery > 75) {
                addOpp("Regional Scout Showcase (Recovery Met)");
                matches++;
            }
            if(currentTraining > 85) {
                addOpp("Elite Powerlifting Meet (Strength Met)");
                matches++;
            }
            if(currentProtein > 140) {
                addOpp("Sponsorship: Nutrition Brand Ambassador");
                matches++;
            }

            if(matches === 0) {
                opportunityList.innerHTML = `<li class="empty-state">No matches. Increase performance stats to unlock.</li>`;
            }

            if(dashOpps) dashOpps.innerText = matches;
        }

        // --- 3. PREDICTIVE INJURY RISK MATH ---
        let riskScore = 10; // Base baseline
        if (currentTraining > 0) {
            let imbalance = currentTraining - currentRecovery;
            riskScore = Math.max(5, Math.min(95, 20 + (imbalance * 1.5))); 
        }
        riskScore = Math.round(riskScore);

        if(riskScoreEl) {
            riskScoreEl.innerText = riskScore + "%";
            riskScoreEl.className = ""; 
            if(riskScore < 30) {
                riskScoreEl.classList.add("risk-low");
                if(riskTextEl) riskTextEl.innerText = "Optimal load. Injury probability minimal.";
            } else if (riskScore < 60) {
                riskScoreEl.classList.add("risk-med");
                if(riskTextEl) riskTextEl.innerText = "Moderate risk. Monitor fatigue levels closely.";
            } else {
                riskScoreEl.classList.add("risk-high");
                if(riskTextEl) riskTextEl.innerText = "CRITICAL: Load/Recovery imbalance. Immediate rest advised.";
            }
        }

        // --- 4. AI SMART RECOMMENDATIONS ---
        if(recsListEl) {
            recsListEl.innerHTML = ""; // Clear old
            let recs = [];

            if (riskScore > 60) recs.push(`🔴 Reduce training load by at least ${Math.round(currentTraining * 0.2)}% tomorrow.`);
            else if (riskScore < 30 && currentTraining > 70) recs.push(`🟢 Peak State: Schedule a heavy PR session within 48 hours.`);

            if (currentRecovery < 50) recs.push(`🟡 Prioritize sleep > 8 hours and active stretching today.`);
            if (currentProtein > 0 && currentProtein < 120) recs.push(`🟡 Increase protein intake by roughly 30g to aid tissue repair.`);
            if (recs.length === 0) recs.push(`🟢 Continue current regimen. Trends are stable.`);

            recs.forEach(rec => {
                const li = document.createElement("li");
                li.style.padding = "8px 0";
                li.style.borderBottom = "1px solid rgba(255,255,255,0.1)";
                li.innerText = rec;
                recsListEl.appendChild(li);
            });
        }

        // --- 5. SCHOLARSHIP PROBABILITY MATH ---
        if(scholarshipScoreEl && radarChart) {
            let stats = radarChart.data.datasets[0].data;
            let avg = stats.reduce((a, b) => a + b, 0) / stats.length;
            
            let gameReadinessMod = (currentRecovery / 100) * 10; 
            let finalProb = Math.min(99, Math.round((avg * 0.8) + gameReadinessMod));
            
            scholarshipScoreEl.innerText = finalProb + "%";
        }

        // --- 6. UPDATE COACH ROSTER ROW ---
        const cLoad = document.getElementById("coachLoad");
        const cRec = document.getElementById("coachRec");
        const cRisk = document.getElementById("coachRisk");
        const cAct = document.getElementById("coachAction");

        if(cLoad) {
            cLoad.innerText = currentTraining + "%";
            cRec.innerText = currentRecovery + "%";
            cRisk.innerText = riskScore + "%";
            
            if(riskScore > 60) {
                cRisk.style.color = "var(--danger)";
                if(cAct) cAct.innerHTML = `<span style="background: rgba(239, 68, 68, 0.2); color: var(--danger); padding: 4px 8px; border-radius: 4px; font-size: 0.8rem;">Flagged</span>`;
            } else {
                cRisk.style.color = "var(--accent-green)";
                if(cAct) cAct.innerHTML = `<span style="background: rgba(16, 185, 129, 0.2); color: var(--accent-green); padding: 4px 8px; border-radius: 4px; font-size: 0.8rem;">Active</span>`;
            }
        }
    }

    function addOpp(text) {
        const li = document.createElement("li");
        li.innerText = text;
        if(opportunityList) opportunityList.appendChild(li);
    }

    /* ================= 5.5 COACH VIEW TOGGLE LOGIC ================= */
    const coachBtn = document.getElementById("coachToggleBtn");
    const backToAthleteBtn = document.getElementById("backToAthleteBtn");
    const viewCoach = document.getElementById("view-coach");

    if (coachBtn && backToAthleteBtn && viewCoach) {
        coachBtn.addEventListener("click", () => {
            // Hide all standard views
            views.forEach(v => v.classList.remove("active"));
            navItems.forEach(b => b.classList.remove("active"));
            
            // Show Coach View
            viewCoach.classList.add("active");
            coachBtn.classList.add("active");

            // Update user name in roster
            const storedUser = JSON.parse(localStorage.getItem("athleosphereUser"));
            if(storedUser) {
                const nameField = document.getElementById("coachViewCurrentUser");
                if (nameField) nameField.innerText = storedUser.name;
            }
        });

        backToAthleteBtn.addEventListener("click", () => {
            viewCoach.classList.remove("active");
            coachBtn.classList.remove("active");
            
            // Route back to dashboard
            const dashBtn = document.querySelector('[data-view="dashboard"]');
            const dashView = document.getElementById("view-dashboard");
            if(dashBtn) dashBtn.classList.add("active");
            if(dashView) dashView.classList.add("active");
        });
    }

    /* ================= 6. AI CHAT WIDGET LOGIC ================= */
    const aiToggle = document.getElementById("aiToggle");
    const aiChat = document.getElementById("aiChat");
    const aiClose = document.getElementById("aiClose");
    const chatSend = document.getElementById("chatSend");
    const chatInput = document.getElementById("chatInput");
    const chatBody = document.getElementById("chatBody");

    if(aiToggle && aiChat) {
        aiToggle.addEventListener("click", () => aiChat.classList.toggle("hidden"));
        if(aiClose) aiClose.addEventListener("click", () => aiChat.classList.add("hidden"));

        const handleChat = () => {
            const text = chatInput.value;
            if(!text) return;

            // Add User Msg
            chatBody.innerHTML += `<div class="msg user">${text}</div>`;
            chatInput.value = "";
            chatBody.scrollTop = chatBody.scrollHeight;

            // Simulate AI Thinking
            setTimeout(() => {
                let reply = "Keep training hard!";
                const lowerText = text.toLowerCase();
                
                if(lowerText.includes("tired") || lowerText.includes("sore")) 
                    reply = "Based on your charts, take a rest day. Recovery is key.";
                else if(lowerText.includes("food") || lowerText.includes("diet")) 
                    reply = "Prioritize protein (1.5g per lb) and hydration today.";
                else if(lowerText.includes("scout") || lowerText.includes("card")) 
                    reply = "Your Scout Rating is looking good. Focus on consistency to attract sponsors.";

                chatBody.innerHTML += `<div class="msg ai">${reply}</div>`;
                chatBody.scrollTop = chatBody.scrollHeight;
            }, 1000);
        };

        if(chatSend) chatSend.addEventListener("click", handleChat);
        if(chatInput) {
            chatInput.addEventListener("keypress", (e) => {
                if(e.key === 'Enter') handleChat();
            });
        }
    }

});