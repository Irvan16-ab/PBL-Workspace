// ==================== DATA & STORAGE ====================
let jobdeskData = [];
let rencanaKerja = { m8: "", m9: "", m10: "", m11: "", m12: "", m13: "", m14: "" };

// ==================== DEADLINE OTOMATIS (12 JULI 2026) ====================
function hitungSisaHari() {
    const targetDate = new Date(2026, 6, 12);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
}

function updateDeadline() {
    const sisaHari = hitungSisaHari();
    const deadlineElement = document.getElementById("deadlineCount");
    if (deadlineElement) {
        deadlineElement.innerText = `${sisaHari} Hari Lagi`;
    }
}

function saveData() {
    localStorage.setItem("pbl_final_data", JSON.stringify(jobdeskData));
    localStorage.setItem("pbl_final_rencana", JSON.stringify(rencanaKerja));
    console.log("Data berhasil disimpan:", { jobdeskData, rencanaKerja });
}

function loadData() {
    const stored = localStorage.getItem("pbl_final_data");
    if (stored) {
        jobdeskData = JSON.parse(stored);
    } else {
        jobdeskData = [
            { id: 1, nama: "Pengolahan Peta Batimetri", detail: "Digitasi dan koreksi pasang surut", pic: ["Joana", "Anju", "Nadia"], catatan: "", progress: { m8:"belum", m9:"belum", m10:"belum", m11:"belum", m12:"belum", m13:"belum", m14:"belum" } },
            { id: 2, nama: "Pengolahan Uji Akurasi Horizontal & Vertikal", detail: "Analisis ketelitian posisi dan kedalaman", pic: ["Irvan Fauzi", "Rabiyatul Adawiyah", "Nabilah Irsyah"], catatan: "", progress: { m8:"belum", m9:"belum", m10:"belum", m11:"belum", m12:"belum", m13:"belum", m14:"belum" } },
            { id: 3, nama: "Pengolahan CTD", detail: "Salinitas, Temperature, Conductivity", pic: ["Laudya", "Rendy Susanto"], catatan: "", progress: { m8:"belum", m9:"belum", m10:"belum", m11:"belum", m12:"belum", m13:"belum", m14:"belum" } },
            { id: 4, nama: "Pengolahan Data Transfer Elevasi", detail: "Pembuatan Profil Memanjang dan Melintang", pic: ["Irvan Fauzi", "Joana Chintya", "Nabilah Irsyah"], catatan: "", progress: { m8:"belum", m9:"belum", m10:"belum", m11:"belum", m12:"belum", m13:"belum", m14:"belum" } },
            { id: 5, nama: "Laporan Akhir", detail: "Penyusunan Bab I-V & Daftar Pustaka", pic: ["Irvan Fauzi", "Rabiyatul Adawiyah", "Nabilah Irsyah"], catatan: "", progress: { m8:"belum", m9:"belum", m10:"belum", m11:"belum", m12:"belum", m13:"belum", m14:"belum" } },
            { id: 6, nama: "Video PBL", detail: "Editing dan produksi video", pic: ["Irvan Fauzi"], catatan: "", progress: { m8:"belum", m9:"belum", m10:"belum", m11:"belum", m12:"belum", m13:"belum", m14:"belum" } },
            { id: 7, nama: "Poster PBL", detail: "Desain dan layout poster", pic: ["Rabiyatul Adawiyah"], catatan: "", progress: { m8:"belum", m9:"belum", m10:"belum", m11:"belum", m12:"belum", m13:"belum", m14:"belum" } },
            { id: 8, nama: "Draft HKI", detail: "Penyusunan Hak Kekayaan Intelektual", pic: ["Nabilah Irsyah"], catatan: "", progress: { m8:"belum", m9:"belum", m10:"belum", m11:"belum", m12:"belum", m13:"belum", m14:"belum" } },
            { id: 9, nama: "BAST", detail: "Berita Acara Serah Terima", pic: ["Joana"], catatan: "", progress: { m8:"belum", m9:"belum", m10:"belum", m11:"belum", m12:"belum", m13:"belum", m14:"belum" } }
        ];
        saveData();
    }
    
    const storedRencana = localStorage.getItem("pbl_final_rencana");
    if (storedRencana) {
        rencanaKerja = JSON.parse(storedRencana);
    } else {
        rencanaKerja = {
            m8: "Pengolahan Data Transfer Elevasi",
            m9: "Pengolahan Peta Batimetri",
            m10: "Pengolahan Uji Akurasi",
            m11: "Pengolahan CTD",
            m12: "Penyusunan Laporan Akhir",
            m13: "Pembuatan Poster & Video",
            m14: "Finalisasi dan BAST"
        };
        saveData();
    }
}

// ==================== STATISTIK ====================
function updateStats() {
    const anggotaSet = new Set();
    let totalProgress = 0, totalSelesai = 0, totalCells = 0;
    jobdeskData.forEach(job => {
        job.pic.forEach(p => anggotaSet.add(p.trim()));
        ["m8","m9","m10","m11","m12","m13","m14"].forEach(m => {
            totalCells++;
            if (job.progress[m] === "selesai") { totalSelesai++; totalProgress++; }
            else if (job.progress[m] === "progres") totalProgress += 0.5;
        });
    });
    const persen = totalCells > 0 ? (totalProgress / totalCells * 100).toFixed(1) : 0;
    
    const totalAnggotaEl = document.getElementById("totalAnggota");
    const totalJobEl = document.getElementById("totalJob");
    const persenProgressEl = document.getElementById("persenProgress");
    const taskSelesaiEl = document.getElementById("taskSelesai");
    
    if (totalAnggotaEl) totalAnggotaEl.innerText = anggotaSet.size;
    if (totalJobEl) totalJobEl.innerText = jobdeskData.length;
    if (persenProgressEl) persenProgressEl.innerText = persen + "%";
    if (taskSelesaiEl) taskSelesaiEl.innerText = totalSelesai;
}

// ==================== RENCANA KERJA ====================
function renderRencanaKerja() {
    const container = document.getElementById("rencanaContainer");
    if (!container) return;
    const mingguList = ["m8", "m9", "m10", "m11", "m12", "m13", "m14"];
    const mingguNama = ["Minggu 8", "Minggu 9", "Minggu 10", "Minggu 11", "Minggu 12", "Minggu 13", "Minggu 14"];
    container.innerHTML = mingguList.map((m, i) => `
        <div class="rencana-item">
            <div class="rencana-week">${mingguNama[i]}</div>
            <input type="text" id="rencana_${m}" value="${escapeHtml(rencanaKerja[m] || "")}" placeholder="Rencana pekerjaan minggu ${i+8}...">
        </div>
    `).join("");
}

// Fungsi simpan rencana - DIPERBAIKI
window.simpanRencana = function() {
    console.log("Tombol Simpan Rencana ditekan");
    const mingguList = ["m8", "m9", "m10", "m11", "m12", "m13", "m14"];
    let adaPerubahan = false;
    
    mingguList.forEach(m => {
        const input = document.getElementById(`rencana_${m}`);
        if (input) {
            const nilaiBaru = input.value;
            if (rencanaKerja[m] !== nilaiBaru) {
                rencanaKerja[m] = nilaiBaru;
                adaPerubahan = true;
            }
        }
    });
    
    if (adaPerubahan) {
        saveData();
        renderTimelinePage();
        alert("✅ Rencana pekerjaan berhasil disimpan!");
    } else {
        alert("ℹ️ Tidak ada perubahan pada rencana pekerjaan.");
    }
};

// ==================== HALAMAN JOBDESK ====================
function renderFullJobdesk() {
    const container = document.getElementById("jobListFull");
    if (!container) return;
    container.innerHTML = "";
    jobdeskData.forEach(job => {
        const picHtml = job.pic.map(p => `<span class="pic-badge"><i class="fas fa-user"></i> ${escapeHtml(p)}</span>`).join("");
        const hasNote = job.catatan && job.catatan.trim() !== "";
        
        let selesaiCount = 0;
        ["m8","m9","m10","m11","m12","m13","m14"].forEach(m => {
            if (job.progress[m] === "selesai") selesaiCount++;
        });
        const jobProgress = (selesaiCount / 7 * 100).toFixed(0);
        
        const card = document.createElement("div");
        card.className = "job-card";
        card.innerHTML = `
            <div class="job-header">
                <div style="flex:1">
                    <div class="job-title">
                        <i class="fas fa-anchor"></i> ${escapeHtml(job.nama)}
                        <span class="job-progress-badge">${jobProgress}%</span>
                        <button class="note-btn ${hasNote ? 'has-note' : ''}" onclick="openNoteModal(${job.id})">
                            <i class="fas ${hasNote ? 'fa-pen' : 'fa-pen-fancy'}"></i> ${hasNote ? 'Edit Catatan' : 'Tambah Catatan'}
                        </button>
                    </div>
                    <div class="job-detail"><i class="fas fa-tasks"></i> ${escapeHtml(job.detail)}</div>
                    <div class="pic-list">${picHtml}</div>
                    ${hasNote ? `<div class="note-display"><i class="fas fa-sticky-note"></i> <strong>Catatan:</strong> ${escapeHtml(job.catatan)}</div>` : ''}
                </div>
                <div class="job-actions">
                    <button class="action-btn" onclick="editJob(${job.id})"><i class="fas fa-edit"></i> Edit</button>
                    <button class="action-btn danger" onclick="deleteJob(${job.id})"><i class="fas fa-trash"></i> Hapus</button>
                </div>
            </div>
            <div class="progress-week">
                <div class="progress-label"><i class="fas fa-calendar-week"></i> Progress per Minggu</div>
                <div class="progress-buttons">
                    ${renderProgressButtons(job.progress, job.id)}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
    const jobCount2 = document.getElementById("jobCount2");
    if (jobCount2) jobCount2.innerHTML = jobdeskData.length + " items";
}

function renderProgressButtons(progress, jobId) {
    const mingguList = ["m8","m9","m10","m11","m12","m13","m14"];
    const mingguNama = ["M8","M9","M10","M11","M12","M13","M14"];
    const icons = { belum: '⬜', progres: '🔄', selesai: '✅' };
    return mingguList.map((m, i) => {
        const status = progress[m] || "belum";
        return `<button class="progress-btn ${status}" onclick="updateProgress(${jobId}, '${m}')"><span>${mingguNama[i]}</span><span>${icons[status]}</span></button>`;
    }).join("");
}

// ==================== HALAMAN TIMELINE ====================
function renderTimelinePage() {
    const container = document.getElementById("timelineDetailedTable");
    if (!container) return;
    
    const mingguList = ["m8", "m9", "m10", "m11", "m12", "m13", "m14"];
    const mingguNama = ["Minggu 8", "Minggu 9", "Minggu 10", "Minggu 11", "Minggu 12", "Minggu 13", "Minggu 14"];
    
    const weeklyProgress = mingguList.map(minggu => {
        let total = 0;
        jobdeskData.forEach(job => {
            const status = job.progress[minggu] || "belum";
            if (status === "selesai") total += 100;
            else if (status === "progres") total += 50;
        });
        return jobdeskData.length > 0 ? total / jobdeskData.length : 0;
    });
    
    let html = `<div class="timeline-table-container"><table class="timeline-table"><thead><tr><th>Minggu</th><th>Rencana Pekerjaan</th><th>Progress</th><th>Status</th></tr></thead><tbody>`;
    
    for (let i = 0; i < mingguList.length; i++) {
        const minggu = mingguList[i];
        const mingguName = mingguNama[i];
        const rencana = rencanaKerja[minggu] || "-";
        const progress = weeklyProgress[i];
        
        let statusText = "", statusClass = "";
        if (progress >= 100) { statusText = "✅ Selesai"; statusClass = "status-badge-selesai"; }
        else if (progress > 0) { statusText = "🔄 Sedang Berjalan"; statusClass = "status-badge-progres"; }
        else { statusText = "⏳ Belum Dimulai"; statusClass = "status-badge-belum"; }
        
        let color = "#3b82f6";
        if (progress >= 80) color = "#10b981";
        else if (progress >= 40) color = "#f59e0b";
        else color = "#ef4444";
        
        html += `<tr>
            <td class="col-minggu"><strong>${mingguName}</strong></td>
            <td>📋 ${escapeHtml(rencana)}</td>
            <td class="col-progress"><div class="progress-bar-wrapper"><div class="progress-bar-small"><div class="progress-fill-small" style="width: ${progress}%; background: ${color};"></div></div><span class="progress-text-small">${Math.round(progress)}%</span></div></td>
            <td class="col-status"><span class="${statusClass}">${statusText}</span></td>
        </tr>`;
    }
    
    html += `</tbody></table></div>`;
    container.innerHTML = html;
}

// ==================== HALAMAN ANGGOTA ====================
function renderAnggota() {
    const container = document.getElementById("anggotaListFull");
    if (!container) return;
    
    const avatarList = [
        { bg: "linear-gradient(135deg, #3b82f6, #8b5cf6)", icon: "fas fa-user-astronaut" },
        { bg: "linear-gradient(135deg, #10b981, #34d399)", icon: "fas fa-user-ninja" },
        { bg: "linear-gradient(135deg, #f59e0b, #ef4444)", icon: "fas fa-user-secret" },
        { bg: "linear-gradient(135deg, #ec4899, #8b5cf6)", icon: "fas fa-user-graduate" },
        { bg: "linear-gradient(135deg, #06b6d4, #3b82f6)", icon: "fas fa-user-tie" },
        { bg: "linear-gradient(135deg, #8b5cf6, #ec4899)", icon: "fas fa-user-circle" },
        { bg: "linear-gradient(135deg, #ef4444, #f59e0b)", icon: "fas fa-user-md" }
    ];
    
    const anggotaMap = new Map();
    jobdeskData.forEach(job => {
        job.pic.forEach(p => {
            let nama = p.trim();
            if (!anggotaMap.has(nama)) anggotaMap.set(nama, []);
            anggotaMap.get(nama).push(job.nama);
        });
    });
    
    const sortedAnggota = Array.from(anggotaMap.entries()).sort((a, b) => a[0].localeCompare(b[0]));
    
    if (sortedAnggota.length === 0) {
        container.innerHTML = '<div style="padding: 40px; text-align: center; color: #8b92b2;"><i class="fas fa-users" style="font-size: 48px; margin-bottom: 16px; opacity: 0.5;"></i><p>Belum ada anggota terdaftar</p></div>';
        const anggotaCount = document.getElementById("anggotaCount");
        if (anggotaCount) anggotaCount.innerHTML = "0 anggota";
        return;
    }
    
    let index = 0;
    container.innerHTML = sortedAnggota.map(([nama, tugas]) => {
        const avatar = avatarList[index % avatarList.length];
        index++;
        return `
            <div class="anggota-card">
                <div class="anggota-avatar" style="background: ${avatar.bg}">
                    <i class="${avatar.icon}"></i>
                </div>
                <div class="anggota-info">
                    <h4>${escapeHtml(nama)}</h4>
                    <div class="anggota-tugas">
                        ${tugas.map(t => `<span class="tugas-badge">${escapeHtml(t)}</span>`).join("")}
                    </div>
                    <div class="anggota-stats">
                        <span class="job-count"><i class="fas fa-briefcase"></i> ${tugas.length} Jobdesk</span>
                    </div>
                </div>
            </div>
        `;
    }).join("");
    
    const anggotaCount = document.getElementById("anggotaCount");
    if (anggotaCount) anggotaCount.innerHTML = sortedAnggota.length + " anggota";
}

// ==================== FUNGSI CRUD & PROGRESS ====================
window.updateProgress = function(jobId, minggu) {
    const job = jobdeskData.find(j => j.id === jobId);
    if (job) {
        const statusList = ["belum", "progres", "selesai"];
        const current = job.progress[minggu] || "belum";
        const next = statusList[(statusList.indexOf(current) + 1) % statusList.length];
        job.progress[minggu] = next;
        saveData();
        renderFullJobdesk();
        renderTimelinePage();
        updateStats();
    }
};

window.openNoteModal = function(jobId) {
    const job = jobdeskData.find(j => j.id === jobId);
    if (job) {
        document.getElementById("noteJobTitle").innerHTML = `<i class="fas fa-briefcase"></i> ${escapeHtml(job.nama)}`;
        document.getElementById("noteText").value = job.catatan || "";
        document.getElementById("noteModal").style.display = "flex";
        window.currentNoteId = jobId;
    }
};

window.editJob = function(jobId) {
    const job = jobdeskData.find(j => j.id === jobId);
    if (!job) return;
    const newNama = prompt("✏️ Edit Jobdesk:", job.nama);
    if (newNama && newNama.trim()) job.nama = newNama;
    const newDetail = prompt("✏️ Edit Detail Tugas:", job.detail);
    if (newDetail && newDetail.trim()) job.detail = newDetail;
    const newPic = prompt("✏️ Edit PIC (pisah dengan koma):", job.pic.join(", "));
    if (newPic && newPic.trim()) job.pic = newPic.split(",").map(p => p.trim());
    saveData();
    renderFullJobdesk();
    renderTimelinePage();
    renderAnggota();
    updateStats();
    alert("✅ Jobdesk berhasil diperbarui!");
};

window.deleteJob = function(jobId) {
    const job = jobdeskData.find(j => j.id === jobId);
    if (confirm(`⚠️ Hapus jobdesk "${job.nama}"?`)) {
        jobdeskData = jobdeskData.filter(j => j.id !== jobId);
        saveData();
        renderFullJobdesk();
        renderTimelinePage();
        renderAnggota();
        updateStats();
        alert("✅ Jobdesk berhasil dihapus!");
    }
};

function tambahJobdesk() {
    const picInput = document.getElementById("namaAnggota")?.value.trim();
    const jenis = document.getElementById("jenisPekerjaan")?.value.trim();
    const detail = document.getElementById("detailTugas")?.value.trim();
    
    if (!picInput || !jenis || !detail) {
        alert("⚠️ Harap isi semua field!");
        return;
    }
    
    const newJob = {
        id: Date.now(),
        nama: jenis,
        detail: detail,
        pic: picInput.split(",").map(p => p.trim()),
        catatan: "",
        progress: { m8:"belum", m9:"belum", m10:"belum", m11:"belum", m12:"belum", m13:"belum", m14:"belum" }
    };
    
    jobdeskData.push(newJob);
    saveData();
    renderFullJobdesk();
    renderTimelinePage();
    renderAnggota();
    updateStats();
    
    document.getElementById("namaAnggota").value = "";
    document.getElementById("jenisPekerjaan").value = "";
    document.getElementById("detailTugas").value = "";
    
    alert("✅ Jobdesk baru berhasil ditambahkan!");
}

function saveNote() {
    if (window.currentNoteId) {
        const job = jobdeskData.find(j => j.id === window.currentNoteId);
        if (job) {
            job.catatan = document.getElementById("noteText").value;
            saveData();
            renderFullJobdesk();
            alert("✅ Catatan berhasil disimpan!");
        }
    }
    closeModal();
}

function closeModal() {
    const modal = document.getElementById("noteModal");
    if (modal) modal.style.display = "none";
    window.currentNoteId = null;
}

// ==================== NAVIGASI ====================
function navigateTo(page) {
    const dashboardPage = document.getElementById("dashboardPage");
    const jobdeskPage = document.getElementById("jobdeskPage");
    const timelinePage = document.getElementById("timelinePage");
    const anggotaPage = document.getElementById("anggotaPage");
    
    if (dashboardPage) dashboardPage.style.display = "none";
    if (jobdeskPage) jobdeskPage.style.display = "none";
    if (timelinePage) timelinePage.style.display = "none";
    if (anggotaPage) anggotaPage.style.display = "none";
    
    const title = document.getElementById("pageTitle");
    const subtitle = document.getElementById("pageSubtitle");
    
    if (page === "dashboard") {
        if (dashboardPage) dashboardPage.style.display = "block";
        if (title) title.innerText = "Dashboard";
        if (subtitle) subtitle.innerText = "Ringkasan progres tim PBL";
        renderRencanaKerja();
        updateStats();
    } else if (page === "jobdesk") {
        if (jobdeskPage) jobdeskPage.style.display = "block";
        if (title) title.innerText = "Jobdesk";
        if (subtitle) subtitle.innerText = "Daftar semua tugas tim";
        renderFullJobdesk();
    } else if (page === "timeline") {
        if (timelinePage) timelinePage.style.display = "block";
        if (title) title.innerText = "Timeline";
        if (subtitle) subtitle.innerText = "Rencana & Progress per Minggu (M8-M14)";
        renderTimelinePage();
    } else if (page === "anggota") {
        if (anggotaPage) anggotaPage.style.display = "block";
        if (title) title.innerText = "Anggota";
        if (subtitle) subtitle.innerText = "Daftar anggota tim";
        renderAnggota();
    }
    
    document.querySelectorAll(".nav-item").forEach(item => {
        if (item.getAttribute("data-page") === page) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });
    
    updateDeadline();
}

// ==================== UTILITY ====================
function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>]/g, function(m) {
        if (m === "&") return "&amp;";
        if (m === "<") return "&lt;";
        if (m === ">") return "&gt;";
        return m;
    });
}

// ==================== INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
    console.log("🚀 Website PBL Workspace siap digunakan!");
    
    loadData();
    navigateTo("dashboard");
    updateDeadline();
    
    // Event listener untuk tombol tambah jobdesk
    const btnTambah = document.getElementById("btnTambah");
    if (btnTambah) {
        btnTambah.addEventListener("click", tambahJobdesk);
        console.log("Event listener tombol tambah terpasang");
    }
    
    // Event listener untuk tombol simpan rencana - DIPERBAIKI
    const simpanRencanaBtn = document.getElementById("simpanRencana");
    if (simpanRencanaBtn) {
        simpanRencanaBtn.addEventListener("click", window.simpanRencana);
        console.log("Event listener tombol simpan rencana terpasang");
    } else {
        console.error("Tombol simpan rencana tidak ditemukan!");
    }
    
    // Modal event listeners
    const closeModalBtn = document.querySelector(".close-modal");
    if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
    
    const cancelNote = document.getElementById("cancelNote");
    if (cancelNote) cancelNote.addEventListener("click", closeModal);
    
    const saveNote = document.getElementById("saveNote");
    if (saveNote) saveNote.addEventListener("click", saveNote);
    
    window.addEventListener("click", (e) => {
        const modal = document.getElementById("noteModal");
        if (e.target === modal) closeModal();
    });
    
    // Sidebar navigation
    document.querySelectorAll(".nav-item").forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const page = item.getAttribute("data-page");
            if (page) navigateTo(page);
        });
    });
    
    // Update deadline setiap jam
    setInterval(updateDeadline, 3600000);
});