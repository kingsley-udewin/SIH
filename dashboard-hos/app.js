// Hospital IV Drip Monitoring System - Advanced 3D Dashboard with Neural Assistant
class IVMonitoringSystem {
    constructor() {
        this.patients = [];
        this.currentView = 'room-grid'; // New default view: room-grid, patient-grid, detail
        this.selectedPatient = null;
        this.filters = { active: 'all' };
        this.alerts = [];
        this.updateInterval = null;
        this.assistantActive = false;
        this.assistantMessages = [];
        this.roomHighlights = [];
        
        this.init();
    }

    async init() {
        // Load patient data
        this.loadPatientData();
        
        // Initialize UI components
        this.initializeUI();
        this.setupEventListeners();
        this.createBackgroundParticles();
        this.startRealTimeUpdates();
        
        // Hide loading overlay after initialization
        setTimeout(() => {
            document.getElementById('loadingOverlay').classList.add('hidden');
        }, 2000);
    }

    loadPatientData() {
        // Patient data from the provided JSON
        this.patients = [
            {
                id: 1, roomNumber: "301", name: "Sarah Johnson", age: 45, avatar: "SJ",
                admissionDate: "2025-09-23", medication: "Normal Saline", dosage: "1000ml",
                dripLevel: 85, timeRemaining: "2h 15m", status: "stable", alerts: [],
                vitals: { heartRate: 72, bloodPressure: "120/80", temperature: "98.6°F" },
                flowRate: "125ml/h"
            },
            {
                id: 2, roomNumber: "302", name: "Michael Chen", age: 62, avatar: "MC",
                admissionDate: "2025-09-22", medication: "Morphine", dosage: "500ml",
                dripLevel: 23, timeRemaining: "45m", status: "critical", alerts: ["Low Level", "Refill Needed"],
                vitals: { heartRate: 68, bloodPressure: "115/75", temperature: "99.1°F" },
                flowRate: "50ml/h"
            },
            {
                id: 3, roomNumber: "303", name: "Emma Davis", age: 34, avatar: "ED",
                admissionDate: "2025-09-24", medication: "Antibiotics", dosage: "250ml",
                dripLevel: 67, timeRemaining: "1h 20m", status: "stable", alerts: [],
                vitals: { heartRate: 76, bloodPressure: "118/78", temperature: "98.4°F" },
                flowRate: "75ml/h"
            },
            {
                id: 4, roomNumber: "304", name: "James Wilson", age: 28, avatar: "JW",
                admissionDate: "2025-09-25", medication: "Dextrose", dosage: "1000ml",
                dripLevel: 91, timeRemaining: "3h 45m", status: "stable", alerts: [],
                vitals: { heartRate: 74, bloodPressure: "122/82", temperature: "98.7°F" },
                flowRate: "100ml/h"
            },
            {
                id: 5, roomNumber: "305", name: "Lisa Brown", age: 56, avatar: "LB",
                admissionDate: "2025-09-21", medication: "Lactated Ringers", dosage: "500ml",
                dripLevel: 38, timeRemaining: "55m", status: "warning", alerts: ["Flow Rate Low"],
                vitals: { heartRate: 71, bloodPressure: "125/85", temperature: "98.9°F" },
                flowRate: "60ml/h"
            },
            {
                id: 6, roomNumber: "306", name: "Robert Miller", age: 41, avatar: "RM",
                admissionDate: "2025-09-23", medication: "Potassium Chloride", dosage: "250ml",
                dripLevel: 78, timeRemaining: "1h 05m", status: "stable", alerts: [],
                vitals: { heartRate: 69, bloodPressure: "119/76", temperature: "98.5°F" },
                flowRate: "85ml/h"
            },
            {
                id: 7, roomNumber: "307", name: "Amanda Taylor", age: 39, avatar: "AT",
                admissionDate: "2025-09-24", medication: "Insulin", dosage: "100ml",
                dripLevel: 15, timeRemaining: "18m", status: "critical", alerts: ["Critical Level", "Nurse Called"],
                vitals: { heartRate: 78, bloodPressure: "128/88", temperature: "99.2°F" },
                flowRate: "25ml/h"
            },
            {
                id: 8, roomNumber: "308", name: "David Garcia", age: 52, avatar: "DG",
                admissionDate: "2025-09-22", medication: "Heparin", dosage: "500ml",
                dripLevel: 55, timeRemaining: "2h 30m", status: "stable", alerts: [],
                vitals: { heartRate: 73, bloodPressure: "121/79", temperature: "98.6°F" },
                flowRate: "40ml/h"
            },
            {
                id: 9, roomNumber: "309", name: "Jennifer Lee", age: 47, avatar: "JL",
                admissionDate: "2025-09-25", medication: "Vancomycin", dosage: "250ml",
                dripLevel: 82, timeRemaining: "1h 15m", status: "stable", alerts: [],
                vitals: { heartRate: 70, bloodPressure: "117/77", temperature: "98.3°F" },
                flowRate: "80ml/h"
            },
            {
                id: 10, roomNumber: "310", name: "Thomas Anderson", age: 33, avatar: "TA",
                admissionDate: "2025-09-23", medication: "Metronidazole", dosage: "500ml",
                dripLevel: 44, timeRemaining: "1h 35m", status: "warning", alerts: ["Bubble Detected"],
                vitals: { heartRate: 75, bloodPressure: "123/81", temperature: "98.8°F" },
                flowRate: "70ml/h"
            },
            {
                id: 11, roomNumber: "311", name: "Maria Rodriguez", age: 29, avatar: "MR",
                admissionDate: "2025-09-24", medication: "Ondansetron", dosage: "100ml",
                dripLevel: 73, timeRemaining: "42m", status: "stable", alerts: [],
                vitals: { heartRate: 72, bloodPressure: "116/74", temperature: "98.4°F" },
                flowRate: "45ml/h"
            },
            {
                id: 12, roomNumber: "312", name: "Kevin Thompson", age: 58, avatar: "KT",
                admissionDate: "2025-09-21", medication: "Furosemide", dosage: "250ml",
                dripLevel: 19, timeRemaining: "28m", status: "critical", alerts: ["Critical Level", "Flow Stopped"],
                vitals: { heartRate: 77, bloodPressure: "130/90", temperature: "99.0°F" },
                flowRate: "35ml/h"
            }
        ];
    }

    initializeUI() {
        this.updateSystemTime();
        this.updateStats();
        this.renderRoomGrid3D(); // New primary view
        this.setupAlerts();
        this.initializeAssistant();
    }

    setupEventListeners() {
        // Filter toggles - Fixed implementation
        document.querySelectorAll('.filter-toggle').forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                const filter = e.target.dataset.filter;
                console.log('Filter clicked:', filter); // Debug log
                this.handleFilterChange(filter);
            });
        });

        // Back buttons
        const backButton = document.getElementById('backButton');
        if (backButton) {
            backButton.addEventListener('click', () => {
                this.showRoomGridView();
            });
        }

        const backToRoomsBtn = document.getElementById('backToRoomsBtn');
        if (backToRoomsBtn) {
            backToRoomsBtn.addEventListener('click', () => {
                this.showRoomGridView();
            });
        }

        // Nurse call button (floating)
        const nurseCallButton = document.getElementById('nurseCallButton');
        if (nurseCallButton) {
            nurseCallButton.addEventListener('click', () => {
                this.triggerGlobalNurseCall();
            });
        }

        // Neural Assistant - Fixed implementation
        const neuralAssistantBtn = document.getElementById('neuralAssistantBtn');
        if (neuralAssistantBtn) {
            neuralAssistantBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Neural Assistant button clicked'); // Debug log
                this.toggleAssistant();
            });
        }

        const closeAssistant = document.getElementById('closeAssistant');
        if (closeAssistant) {
            closeAssistant.addEventListener('click', () => {
                this.toggleAssistant();
            });
        }

        // Assistant input
        const assistantInput = document.getElementById('assistantInput');
        if (assistantInput) {
            assistantInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                    this.handleAssistantQuery(e.target.value);
                    e.target.value = '';
                }
            });
        }

        const assistantSend = document.getElementById('assistantSend');
        if (assistantSend) {
            assistantSend.addEventListener('click', () => {
                const input = document.getElementById('assistantInput');
                if (input && input.value.trim()) {
                    this.handleAssistantQuery(input.value);
                    input.value = '';
                }
            });
        }

        // Voice input button
        const voiceInputBtn = document.getElementById('voiceInputBtn');
        if (voiceInputBtn) {
            voiceInputBtn.addEventListener('click', () => {
                this.handleVoiceInput();
            });
        }

        // Assistant suggestions
        document.querySelectorAll('.suggestion-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                const query = pill.dataset.query;
                this.handleAssistantQuery(query);
            });
        });
    }

    // NEW: Render 3D Room Grid (Primary View) - Fixed filtering
    renderRoomGrid3D() {
        const grid = document.getElementById('roomGrid3D');
        if (!grid) return;

        grid.innerHTML = '';
        const filteredPatients = this.getFilteredPatients();
        console.log('Rendering room grid, filtered patients:', filteredPatients.length); // Debug log

        filteredPatients.forEach(patient => {
            const card = this.createRoomCard3D(patient);
            grid.appendChild(card);
        });

        // If no patients match filter, show message
        if (filteredPatients.length === 0) {
            const noResultsMessage = document.createElement('div');
            noResultsMessage.className = 'no-results-message';
            noResultsMessage.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; color: var(--text-secondary); padding: 40px;">
                    <i class="fas fa-search" style="font-size: 48px; margin-bottom: 16px; opacity: 0.5;"></i>
                    <p>No rooms match the current filter criteria.</p>
                </div>
            `;
            grid.appendChild(noResultsMessage);
        }
    }

    createRoomCard3D(patient) {
        const card = document.createElement('div');
        card.className = `room-card-3d status-${patient.status}`;
        card.dataset.patientId = patient.id;
        card.dataset.roomNumber = patient.roomNumber;

        // Add highlight class if this room is highlighted by assistant
        if (this.roomHighlights.includes(patient.roomNumber)) {
            card.classList.add('assistant-highlighted');
        }

        const quickStatus = this.getQuickStatus(patient);
        const particlesHtml = patient.status === 'critical' ? `
            <div class="room-particles">
                <div class="room-particle"></div>
                <div class="room-particle"></div>
                <div class="room-particle"></div>
            </div>
        ` : '';

        card.innerHTML = `
            <div class="room-status-indicator ${patient.status}"></div>
            <div class="room-number-large">${patient.roomNumber}</div>
            <div class="room-patient-name">${patient.name}</div>
            <div class="room-quick-status">${quickStatus}</div>
            ${particlesHtml}
        `;

        // Add click event for detailed view
        card.addEventListener('click', (e) => {
            this.showPatientDetail(patient.id);
        });

        return card;
    }

    getQuickStatus(patient) {
        if (patient.status === 'critical') {
            return patient.alerts.join(' • ') || 'CRITICAL LEVEL';
        } else if (patient.status === 'warning') {
            return patient.alerts.join(' • ') || 'NEEDS ATTENTION';
        }
        return `${patient.dripLevel}% REMAINING`;
    }

    // Traditional patient grid rendering (preserved)
    renderPatientGrid() {
        const grid = document.getElementById('roomGrid');
        if (!grid) return;

        grid.innerHTML = '';
        const filteredPatients = this.getFilteredPatients();

        filteredPatients.forEach(patient => {
            const card = this.createPatientCard(patient);
            grid.appendChild(card);
        });
    }

    // View switching methods
    showRoomGridView() {
        const roomGridContainer = document.getElementById('roomGridContainer');
        const patientGridContainer = document.getElementById('patientGridContainer');
        const detailView = document.getElementById('patientDetailView');

        // Hide other views
        if (patientGridContainer) patientGridContainer.classList.add('hidden');
        if (detailView) detailView.classList.remove('active');
        
        setTimeout(() => {
            if (detailView) detailView.classList.add('hidden');
            if (roomGridContainer) roomGridContainer.classList.remove('hidden');
            this.currentView = 'room-grid';
            this.selectedPatient = null;
        }, 300);
    }

    showPatientGridView() {
        const roomGridContainer = document.getElementById('roomGridContainer');
        const patientGridContainer = document.getElementById('patientGridContainer');
        const detailView = document.getElementById('patientDetailView');

        // Hide other views
        if (roomGridContainer) roomGridContainer.classList.add('hidden');
        if (detailView) detailView.classList.remove('active');
        
        setTimeout(() => {
            if (detailView) detailView.classList.add('hidden');
            if (patientGridContainer) patientGridContainer.classList.remove('hidden');
            this.currentView = 'patient-grid';
            this.renderPatientGrid();
        }, 300);
    }

    updateSystemTime() {
        const updateTime = () => {
            const now = new Date();
            const timeString = now.toLocaleString('en-US', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            
            const timeElement = document.getElementById('systemTime');
            if (timeElement) {
                timeElement.textContent = timeString;
            }
        };

        updateTime();
        setInterval(updateTime, 1000);
    }

    updateStats() {
        const totalDrips = this.patients.length;
        const endingSoon = this.patients.filter(p => this.parseTimeRemaining(p.timeRemaining) < 60).length;
        const activeAlerts = this.patients.reduce((sum, p) => sum + p.alerts.length, 0);

        const totalDripsEl = document.getElementById('totalDrips');
        const endingSoonEl = document.getElementById('endingSoon');
        const activeAlertsEl = document.getElementById('activeAlerts');
        
        if (totalDripsEl) totalDripsEl.textContent = totalDrips;
        if (endingSoonEl) endingSoonEl.textContent = endingSoon;
        if (activeAlertsEl) activeAlertsEl.textContent = activeAlerts;
    }

    parseTimeRemaining(timeString) {
        // Convert time remaining string to minutes
        const parts = timeString.split(' ');
        let totalMinutes = 0;
        
        parts.forEach(part => {
            if (part.includes('h')) {
                totalMinutes += parseInt(part) * 60;
            } else if (part.includes('m')) {
                totalMinutes += parseInt(part);
            }
        });
        
        return totalMinutes;
    }

    // Fixed filtering method
    getFilteredPatients() {
        console.log('Current filter:', this.filters.active); // Debug log
        if (this.filters.active === 'all') {
            return this.patients;
        }
        const filtered = this.patients.filter(patient => patient.status === this.filters.active);
        console.log('Filtered patients:', filtered.length); // Debug log
        return filtered;
    }

    // Preserved patient card creation method
    createPatientCard(patient) {
        const card = document.createElement('div');
        card.className = `patient-card status-${patient.status}`;
        card.dataset.patientId = patient.id;

        // Get medication icon
        const medicationIcon = this.getMedicationIcon(patient.medication);
        
        // Get liquid level color class
        const liquidColorClass = this.getLiquidColorClass(patient.dripLevel);
        
        card.innerHTML = `
            <div class="card-header">
                <div class="room-number">ROOM ${patient.roomNumber}</div>
                <div class="patient-avatar">${patient.avatar}</div>
            </div>
            
            <div class="patient-info">
                <div class="patient-name">${patient.name}</div>
                <div class="patient-details">
                    Age: ${patient.age} • Admitted: ${patient.admissionDate}
                </div>
            </div>
            
            <div class="medication-info">
                <div class="medication-name">
                    <i class="${medicationIcon}"></i>
                    ${patient.medication}
                </div>
                <div class="medication-dosage">${patient.dosage} @ ${patient.flowRate}</div>
            </div>
            
            <div class="iv-bottle-container">
                <div class="iv-bottle-3d">
                    <div class="bottle-body">
                        <div class="liquid-level ${liquidColorClass}" style="height: ${patient.dripLevel}%">
                            <div class="liquid-bubbles">
                                <div class="bubble"></div>
                                <div class="bubble"></div>
                            </div>
                        </div>
                    </div>
                    <div class="bottle-cap"></div>
                    <div class="flow-tube"></div>
                </div>
                
                <div class="drip-stats">
                    <div class="time-remaining ${this.getTimeRemainingClass(patient.timeRemaining)}">${patient.timeRemaining}</div>
                    <div class="flow-rate">${patient.flowRate}</div>
                    <div class="drip-level">${patient.dripLevel}% remaining</div>
                </div>
            </div>
            
            ${patient.alerts.length > 0 ? `
                <div class="alert-badges">
                    ${patient.alerts.map(alert => `<div class="alert-badge">${alert}</div>`).join('')}
                </div>
            ` : ''}
            
            <button class="call-nurse-btn" onclick="ivSystem.callNurse(${patient.id})">
                <i class="fas fa-user-nurse"></i> Call Nurse
            </button>
        `;

        // Add click event for detailed view
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('call-nurse-btn') && !e.target.closest('.call-nurse-btn')) {
                this.showPatientDetail(patient.id);
            }
        });

        return card;
    }

    getMedicationIcon(medication) {
        const icons = {
            'Normal Saline': 'fas fa-tint',
            'Morphine': 'fas fa-pills',
            'Antibiotics': 'fas fa-capsules',
            'Dextrose': 'fas fa-flask',
            'Lactated Ringers': 'fas fa-tint',
            'Potassium Chloride': 'fas fa-vial',
            'Insulin': 'fas fa-syringe',
            'Heparin': 'fas fa-prescription-bottle',
            'Vancomycin': 'fas fa-capsules',
            'Metronidazole': 'fas fa-pills',
            'Ondansetron': 'fas fa-tablets',
            'Furosemide': 'fas fa-prescription-bottle-alt'
        };
        return icons[medication] || 'fas fa-flask';
    }

    getLiquidColorClass(level) {
        if (level > 70) return 'stable';
        if (level > 30) return 'warning';
        return 'critical';
    }

    getTimeRemainingClass(timeString) {
        const minutes = this.parseTimeRemaining(timeString);
        if (minutes < 30) return 'critical';
        if (minutes < 60) return 'warning';
        return 'stable';
    }

    // Fixed filter change handler
    handleFilterChange(filter) {
        console.log('Handling filter change to:', filter); // Debug log
        
        // Update active filter
        document.querySelectorAll('.filter-toggle').forEach(toggle => {
            toggle.classList.remove('active');
        });
        
        const activeToggle = document.querySelector(`[data-filter="${filter}"]`);
        if (activeToggle) {
            activeToggle.classList.add('active');
        }
        
        this.filters.active = filter;
        
        // Update current view
        if (this.currentView === 'room-grid') {
            this.renderRoomGrid3D();
        } else if (this.currentView === 'patient-grid') {
            this.renderPatientGrid();
        }
        
        // Show feedback message
        const filterCounts = {
            'all': this.patients.length,
            'critical': this.patients.filter(p => p.status === 'critical').length,
            'warning': this.patients.filter(p => p.status === 'warning').length
        };
        
        const count = filterCounts[filter];
        const statusText = filter.toUpperCase();
        
        this.showAlert({
            type: 'info',
            message: `Showing ${count} ${statusText} patient${count !== 1 ? 's' : ''}`,
            duration: 2000
        });
    }

    showPatientDetail(patientId) {
        const patient = this.patients.find(p => p.id === patientId);
        if (!patient) return;

        this.selectedPatient = patient;
        this.currentView = 'detail';

        const detailView = document.getElementById('patientDetailView');
        const roomGridContainer = document.getElementById('roomGridContainer');
        const patientGridContainer = document.getElementById('patientGridContainer');
        const detailContent = document.getElementById('detailContent');

        // Create detailed patient view
        if (detailContent) {
            detailContent.innerHTML = this.createDetailedPatientView(patient);
        }

        // Show detail view with animation
        if (roomGridContainer) roomGridContainer.classList.add('hidden');
        if (patientGridContainer) patientGridContainer.classList.add('hidden');
        if (detailView) detailView.classList.remove('hidden');
        
        setTimeout(() => {
            if (detailView) detailView.classList.add('active');
        }, 10);
    }

    createDetailedPatientView(patient) {
        const medicationIcon = this.getMedicationIcon(patient.medication);
        const liquidColorClass = this.getLiquidColorClass(patient.dripLevel);
        
        return `
            <div class="detail-grid">
                <div class="detail-left">
                    <div class="patient-profile">
                        <div class="profile-header">
                            <div class="profile-avatar">${patient.avatar}</div>
                            <div class="profile-info">
                                <h2>${patient.name}</h2>
                                <p>Room ${patient.roomNumber} • Age ${patient.age}</p>
                                <p>Admitted: ${patient.admissionDate}</p>
                            </div>
                        </div>
                        
                        <div class="vitals-grid">
                            <div class="vital-card">
                                <div class="vital-value">${patient.vitals.heartRate}</div>
                                <div class="vital-label">Heart Rate</div>
                                <div class="vital-unit">BPM</div>
                            </div>
                            <div class="vital-card">
                                <div class="vital-value">${patient.vitals.bloodPressure}</div>
                                <div class="vital-label">Blood Pressure</div>
                                <div class="vital-unit">mmHg</div>
                            </div>
                            <div class="vital-card">
                                <div class="vital-value">${patient.vitals.temperature}</div>
                                <div class="vital-label">Temperature</div>
                                <div class="vital-unit">°F</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="detail-right">
                    <div class="large-iv-bottle">
                        <div class="bottle-3d-large">
                            <div class="bottle-body-large">
                                <div class="liquid-level-large ${liquidColorClass}" style="height: ${patient.dripLevel}%">
                                    <div class="liquid-bubbles-large">
                                        <div class="bubble"></div>
                                        <div class="bubble"></div>
                                        <div class="bubble"></div>
                                    </div>
                                </div>
                            </div>
                            <div class="bottle-cap-large"></div>
                            <div class="flow-tube-large"></div>
                        </div>
                        
                        <div class="medication-details">
                            <h3><i class="${medicationIcon}"></i> ${patient.medication}</h3>
                            <div class="dosage-info">
                                <div class="dosage-amount">${patient.dosage}</div>
                                <div class="flow-rate-detail">${patient.flowRate}</div>
                                <div class="time-remaining-large ${this.getTimeRemainingClass(patient.timeRemaining)}">
                                    ${patient.timeRemaining} remaining
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    ${patient.alerts.length > 0 ? `
                        <div class="alert-panel">
                            <h4>Active Alerts</h4>
                            ${patient.alerts.map(alert => `
                                <div class="alert-item">
                                    <i class="fas fa-exclamation-triangle"></i>
                                    <span>${alert}</span>
                                    <div class="alert-time">Just now</div>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    <div class="action-buttons">
                        <button class="btn-large call-nurse" onclick="ivSystem.callNurse(${patient.id})">
                            <i class="fas fa-user-nurse"></i>
                            Call Nurse
                        </button>
                        <button class="btn-large acknowledge" onclick="ivSystem.acknowledgeAlert(${patient.id})">
                            <i class="fas fa-check"></i>
                            Acknowledge
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Neural Assistant Implementation - Fixed
    initializeAssistant() {
        this.assistantMessages = [
            {
                type: 'system',
                content: 'Hello! I\'m ARIA, your Neural Assistant. I can help you monitor rooms, filter alerts, and manage patient care. Try asking me about critical rooms or drips ending soon.',
                timestamp: new Date()
            }
        ];
        this.renderAssistantMessages();
    }

    // Fixed toggle assistant method
    toggleAssistant() {
        const panel = document.getElementById('neuralAssistantPanel');
        if (!panel) {
            console.error('Neural assistant panel not found');
            return;
        }
        
        this.assistantActive = !this.assistantActive;
        console.log('Assistant active:', this.assistantActive); // Debug log
        
        if (this.assistantActive) {
            panel.classList.remove('hidden');
            panel.classList.add('active');
            
            // Focus on input
            setTimeout(() => {
                const input = document.getElementById('assistantInput');
                if (input) input.focus();
            }, 500);
        } else {
            panel.classList.remove('active');
            setTimeout(() => {
                panel.classList.add('hidden');
            }, 500);
        }
    }

    handleAssistantQuery(query) {
        // Add user message
        this.addAssistantMessage('user', query);
        
        // Process query and generate response
        const response = this.processAssistantQuery(query.toLowerCase());
        
        // Add assistant response after a brief delay
        setTimeout(() => {
            this.addAssistantMessage('assistant', response.message);
            
            // Execute any actions
            if (response.action) {
                response.action();
            }
        }, 500);
    }

    processAssistantQuery(query) {
        // Room refill queries
        if (query.includes('refill') || query.includes('low level')) {
            const needRefill = this.patients.filter(p => p.dripLevel < 30 || p.alerts.includes('Low Level') || p.alerts.includes('Refill Needed'));
            const roomNumbers = needRefill.map(p => p.roomNumber);
            
            return {
                message: `${needRefill.length} rooms need refill: ${roomNumbers.join(', ')}. I've highlighted them for you.`,
                action: () => this.highlightRooms(roomNumbers)
            };
        }
        
        // Critical alerts
        if (query.includes('critical') || query.includes('emergency')) {
            const critical = this.patients.filter(p => p.status === 'critical');
            const roomNumbers = critical.map(p => p.roomNumber);
            
            return {
                message: `${critical.length} critical rooms detected: ${roomNumbers.map(n => `Room ${n}`).join(', ')}. Issues: ${critical.map(p => p.alerts.join(', ')).join(' | ')}.`,
                action: () => this.highlightRooms(roomNumbers)
            };
        }
        
        // Drips ending soon
        if (query.includes('ending soon') || query.includes('time remaining')) {
            const endingSoon = this.patients.filter(p => this.parseTimeRemaining(p.timeRemaining) < 60);
            const roomNumbers = endingSoon.map(p => p.roomNumber);
            
            return {
                message: `${endingSoon.length} drips ending soon (< 1 hour): ${roomNumbers.map(n => `Room ${n}`).join(', ')}. I've highlighted them.`,
                action: () => this.highlightRooms(roomNumbers)
            };
        }
        
        // Warning status
        if (query.includes('warning') || query.includes('attention')) {
            const warnings = this.patients.filter(p => p.status === 'warning');
            const roomNumbers = warnings.map(p => p.roomNumber);
            
            return {
                message: `${warnings.length} rooms need attention: ${roomNumbers.map(n => `Room ${n}`).join(', ')}. Issues: ${warnings.map(p => p.alerts.join(', ') || 'Monitor closely').join(' | ')}.`,
                action: () => this.highlightRooms(roomNumbers)
            };
        }
        
        // Specific room queries
        const roomMatch = query.match(/room\s*(\d+)/);
        if (roomMatch) {
            const roomNumber = roomMatch[1];
            const patient = this.patients.find(p => p.roomNumber === roomNumber);
            
            if (patient) {
                return {
                    message: `Room ${roomNumber}: ${patient.name}, ${patient.medication} (${patient.dosage}), ${patient.dripLevel}% remaining, Status: ${patient.status.toUpperCase()}.`,
                    action: () => this.showPatientDetail(patient.id)
                };
            } else {
                return {
                    message: `Room ${roomNumber} not found in the current system.`
                };
            }
        }
        
        // Nurse call queries
        if (query.includes('call nurse') || query.includes('nurse call')) {
            const roomMatch = query.match(/\d+/);
            if (roomMatch) {
                const roomNumber = roomMatch[0];
                const patient = this.patients.find(p => p.roomNumber === roomNumber);
                if (patient) {
                    return {
                        message: `Nurse call activated for Room ${roomNumber} (${patient.name}). Medical staff have been notified.`,
                        action: () => this.callNurse(patient.id)
                    };
                }
            }
            
            return {
                message: `Please specify a room number for the nurse call (e.g., "Call nurse for Room 302").`
            };
        }
        
        // Reset filters
        if (query.includes('reset') || query.includes('clear') || query.includes('show all')) {
            return {
                message: `Filters cleared. Showing all 12 rooms in normal view.`,
                action: () => this.resetRoomHighlights()
            };
        }
        
        // Count queries
        if (query.includes('how many') || query.includes('count')) {
            const totalDrips = this.patients.length;
            const stable = this.patients.filter(p => p.status === 'stable').length;
            const warnings = this.patients.filter(p => p.status === 'warning').length;
            const critical = this.patients.filter(p => p.status === 'critical').length;
            
            return {
                message: `Current status: ${totalDrips} total patients. ${stable} stable, ${warnings} warnings, ${critical} critical. ${this.patients.filter(p => this.parseTimeRemaining(p.timeRemaining) < 60).length} ending soon.`
            };
        }
        
        // Default response
        return {
            message: `I can help with: "Which rooms need refill?", "Show critical alerts", "How many drips ending soon?", "Call nurse for Room 302", "Show Room 305 status", or "Reset filters".`
        };
    }

    addAssistantMessage(type, content) {
        const message = {
            type: type,
            content: content,
            timestamp: new Date()
        };
        
        this.assistantMessages.push(message);
        this.renderAssistantMessages();
    }

    renderAssistantMessages() {
        const container = document.getElementById('assistantMessages');
        if (!container) return;
        
        // Keep only system message and last 10 exchanges
        const systemMsg = this.assistantMessages.find(m => m.type === 'system');
        const otherMessages = this.assistantMessages.filter(m => m.type !== 'system').slice(-10);
        const messagesToShow = [systemMsg, ...otherMessages].filter(Boolean);
        
        container.innerHTML = messagesToShow.map(msg => {
            const icon = msg.type === 'user' ? 'fas fa-user' : msg.type === 'system' ? 'fas fa-info-circle' : 'fas fa-robot';
            return `
                <div class="assistant-message ${msg.type}">
                    <div class="message-avatar">
                        <i class="${icon}"></i>
                    </div>
                    <div class="message-content">
                        ${msg.content}
                    </div>
                </div>
            `;
        }).join('');
        
        // Scroll to bottom
        container.scrollTop = container.scrollHeight;
    }

    highlightRooms(roomNumbers) {
        this.roomHighlights = roomNumbers;
        this.renderRoomGrid3D();
        
        // Clear highlights after 10 seconds
        setTimeout(() => {
            if (this.roomHighlights.length > 0) {
                this.resetRoomHighlights();
            }
        }, 10000);
    }

    resetRoomHighlights() {
        this.roomHighlights = [];
        this.filters.active = 'all';
        document.querySelectorAll('.filter-toggle').forEach(toggle => {
            toggle.classList.remove('active');
        });
        const allToggle = document.querySelector('[data-filter="all"]');
        if (allToggle) allToggle.classList.add('active');
        this.renderRoomGrid3D();
    }

    handleVoiceInput() {
        // Simulated voice input - in real implementation would use Web Speech API
        this.showAlert({
            type: 'info',
            message: 'Voice input activated. Speak your query...',
            duration: 2000
        });
        
        // For demo, show a sample query after a delay
        setTimeout(() => {
            const sampleQueries = [
                'Which rooms need refill?',
                'Show critical alerts',
                'How many drips ending soon?'
            ];
            const query = sampleQueries[Math.floor(Math.random() * sampleQueries.length)];
            const input = document.getElementById('assistantInput');
            if (input) input.value = query;
        }, 1500);
    }

    callNurse(patientId) {
        const patient = this.patients.find(p => p.id === patientId);
        if (!patient) return;

        // Add ripple effect
        if (event && event.target) {
            this.addRippleEffect(event.target);
        }
        
        // Create alert notification
        this.showAlert({
            type: 'info',
            message: `Nurse called for ${patient.name} in Room ${patient.roomNumber}`,
            duration: 3000
        });

        // Update patient alerts
        if (!patient.alerts.includes('Nurse Called')) {
            patient.alerts.push('Nurse Called');
            this.renderCurrentView();
            this.updateStats();
        }
    }

    acknowledgeAlert(patientId) {
        const patient = this.patients.find(p => p.id === patientId);
        if (!patient) return;

        patient.alerts = [];
        this.renderCurrentView();
        this.updateStats();
        
        this.showAlert({
            type: 'success',
            message: `Alerts acknowledged for ${patient.name}`,
            duration: 2000
        });
        
        // If we're in detail view, update it
        if (this.currentView === 'detail' && this.selectedPatient && this.selectedPatient.id === patientId) {
            this.selectedPatient = patient;
            const detailContent = document.getElementById('detailContent');
            if (detailContent) {
                detailContent.innerHTML = this.createDetailedPatientView(patient);
            }
        }
    }

    renderCurrentView() {
        if (this.currentView === 'room-grid') {
            this.renderRoomGrid3D();
        } else if (this.currentView === 'patient-grid') {
            this.renderPatientGrid();
        }
    }

    addRippleEffect(element) {
        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    showAlert(alertData) {
        const alertsContainer = document.getElementById('alertsContainer');
        if (!alertsContainer) return;

        const alert = document.createElement('div');
        alert.className = `alert-notification ${alertData.type}`;
        alert.innerHTML = `
            <div class="alert-content">
                <i class="fas fa-${alertData.type === 'success' ? 'check-circle' : alertData.type === 'info' ? 'info-circle' : 'exclamation-triangle'}"></i>
                <span>${alertData.message}</span>
            </div>
            <button class="alert-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;

        alertsContainer.appendChild(alert);

        // Auto-remove after duration
        if (alertData.duration) {
            setTimeout(() => {
                if (alert.parentElement) {
                    alert.remove();
                }
            }, alertData.duration);
        }
    }

    triggerGlobalNurseCall() {
        const button = document.getElementById('nurseCallButton');
        
        // Add ripple effect
        if (button) this.addRippleEffect(button);
        
        // Show global nurse call alert
        this.showAlert({
            type: 'info',
            message: 'Emergency nurse call activated. All available nurses notified.',
            duration: 4000
        });
        
        // Open neural assistant for additional commands
        if (!this.assistantActive) {
            setTimeout(() => {
                this.toggleAssistant();
                this.addAssistantMessage('assistant', 'Emergency call received. How can I assist with patient care?');
            }, 1000);
        }
    }

    createBackgroundParticles() {
        const container = document.getElementById('backgroundParticles');
        if (!container) return;

        // Create floating particles for ambient effect
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: rgba(0, 212, 255, 0.3);
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${5 + Math.random() * 10}s infinite linear;
            `;
            container.appendChild(particle);
        }

        // Add CSS animation for floating particles
        if (!document.getElementById('particleAnimation')) {
            const style = document.createElement('style');
            style.id = 'particleAnimation';
            style.textContent = `
                @keyframes float {
                    0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    startRealTimeUpdates() {
        // Simulate real-time updates every 3 seconds
        this.updateInterval = setInterval(() => {
            this.simulateDataUpdates();
        }, 3000);
    }

    simulateDataUpdates() {
        // Randomly update some patient data to simulate real-time changes
        this.patients.forEach(patient => {
            // Decrease drip levels gradually
            if (patient.dripLevel > 0) {
                const decrease = Math.random() * 1.5; // Random decrease 0-1.5%
                patient.dripLevel = Math.max(0, patient.dripLevel - decrease);
                
                // Update status based on drip level
                if (patient.dripLevel < 20 && patient.status !== 'critical') {
                    patient.status = 'critical';
                    if (!patient.alerts.includes('Low Level')) {
                        patient.alerts.push('Low Level');
                    }
                } else if (patient.dripLevel < 40 && patient.dripLevel >= 20 && patient.status === 'stable') {
                    patient.status = 'warning';
                    if (!patient.alerts.includes('Monitor Closely')) {
                        patient.alerts.push('Monitor Closely');
                    }
                }
                
                // Update time remaining based on drip level and flow rate
                const flowRateNum = parseInt(patient.flowRate);
                const remainingMl = (patient.dripLevel / 100) * parseInt(patient.dosage);
                const minutesRemaining = Math.floor(remainingMl / (flowRateNum / 60));
                
                if (minutesRemaining > 60) {
                    const hours = Math.floor(minutesRemaining / 60);
                    const mins = minutesRemaining % 60;
                    patient.timeRemaining = `${hours}h ${mins}m`;
                } else {
                    patient.timeRemaining = `${Math.max(0, minutesRemaining)}m`;
                }
            }
        });

        // Update current view
        this.renderCurrentView();
        
        // Update detailed view if active
        if (this.currentView === 'detail' && this.selectedPatient) {
            const updatedPatient = this.patients.find(p => p.id === this.selectedPatient.id);
            if (updatedPatient) {
                this.selectedPatient = updatedPatient;
                const detailContent = document.getElementById('detailContent');
                if (detailContent) {
                    detailContent.innerHTML = this.createDetailedPatientView(updatedPatient);
                }
            }
        }
        
        this.updateStats();
    }

    setupAlerts() {
        // Show initial alerts for critical patients
        const criticalPatients = this.patients.filter(p => p.status === 'critical');
        
        criticalPatients.forEach((patient, index) => {
            setTimeout(() => {
                this.showAlert({
                    type: 'critical',
                    message: `Critical alert: ${patient.name} in Room ${patient.roomNumber} - ${patient.alerts.join(', ')}`,
                    duration: 0 // Don't auto-remove critical alerts
                });
            }, index * 1000);
        });
    }
}

// Initialize the system when the page loads
let ivSystem;

document.addEventListener('DOMContentLoaded', () => {
    ivSystem = new IVMonitoringSystem();
});

// Enhanced CSS injection for additional detail view and other styles
const enhancedStyles = `
<style>
.assistant-highlighted {
    border-color: var(--neon-purple) !important;
    box-shadow: var(--glow-intensity) rgba(168, 85, 247, 0.8) !important;
    animation: assistantHighlight 2s infinite !important;
}

@keyframes assistantHighlight {
    0%, 100% { 
        box-shadow: var(--glow-intensity) rgba(168, 85, 247, 0.8);
        transform: translateY(-10px) rotateX(5deg) rotateY(-3deg) scale(1.02);
    }
    50% { 
        box-shadow: var(--glow-intensity) rgba(168, 85, 247, 1);
        transform: translateY(-12px) rotateX(5deg) rotateY(-3deg) scale(1.03);
    }
}

.detail-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    max-width: 1200px;
    margin: 0 auto;
}

.patient-profile {
    background: var(--bg-card);
    border: 1px solid var(--neon-blue);
    border-radius: 16px;
    padding: 20px;
    backdrop-filter: blur(10px);
}

.profile-header {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 20px;
}

.profile-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--neon-blue), var(--neon-purple));
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    font-weight: 700;
    color: white;
    box-shadow: var(--glow-intensity) rgba(0, 212, 255, 0.5);
}

.profile-info h2 {
    color: var(--text-primary);
    margin-bottom: 8px;
}

.profile-info p {
    color: var(--text-secondary);
    margin-bottom: 4px;
    font-size: 14px;
}

.vitals-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
}

.vital-card {
    background: rgba(0, 212, 255, 0.1);
    border: 1px solid rgba(0, 212, 255, 0.3);
    border-radius: 12px;
    padding: 15px;
    text-align: center;
}

.vital-value {
    font-size: 24px;
    font-weight: 700;
    color: var(--neon-blue);
    margin-bottom: 4px;
}

.vital-label {
    font-size: 12px;
    color: var(--text-secondary);
    margin-bottom: 2px;
}

.vital-unit {
    font-size: 10px;
    color: var(--text-muted);
}

.large-iv-bottle {
    background: var(--bg-card);
    border: 1px solid var(--neon-green);
    border-radius: 16px;
    padding: 30px;
    text-align: center;
    backdrop-filter: blur(10px);
}

.bottle-3d-large {
    width: 120px;
    height: 160px;
    margin: 0 auto 20px;
    position: relative;
    transform-style: preserve-3d;
    perspective: 400px;
}

.bottle-body-large {
    width: 100%;
    height: 140px;
    background: linear-gradient(135deg, 
        rgba(255, 255, 255, 0.15) 0%,
        rgba(255, 255, 255, 0.08) 50%,
        rgba(0, 0, 0, 0.1) 100%);
    border: 3px solid rgba(255, 255, 255, 0.3);
    border-radius: 12px;
    position: relative;
    overflow: hidden;
    transform: rotateY(-15deg) rotateX(8deg);
}

.liquid-level-large {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    border-radius: 0 0 9px 9px;
    transition: height 1.5s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 0 30px currentColor;
}

.liquid-level-large.stable {
    background: var(--neon-green);
}

.liquid-level-large.warning {
    background: var(--neon-yellow);
}

.liquid-level-large.critical {
    background: var(--neon-red);
    animation: criticalLiquid 1s infinite;
}

.liquid-bubbles-large {
    position: absolute;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

.liquid-bubbles-large .bubble {
    animation-duration: 4s;
}

.bottle-cap-large {
    width: 40px;
    height: 20px;
    background: linear-gradient(135deg, #666, #999);
    border-radius: 4px;
    position: absolute;
    top: -10px;
    left: 50%;
    transform: translateX(-50%);
}

.flow-tube-large {
    width: 4px;
    height: 50px;
    background: linear-gradient(to bottom, transparent 0%, var(--neon-blue) 50%, transparent 100%);
    position: absolute;
    bottom: -50px;
    left: 50%;
    transform: translateX(-50%);
    animation: flowAnimation 2s infinite;
}

.medication-details h3 {
    color: var(--neon-blue);
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.dosage-info {
    text-align: center;
    margin-bottom: 20px;
}

.dosage-amount {
    font-size: 20px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 5px;
}

.flow-rate-detail {
    font-size: 14px;
    color: var(--text-secondary);
    margin-bottom: 10px;
}

.time-remaining-large {
    font-size: 16px;
    font-weight: 600;
    font-family: 'Inter', monospace;
}

.time-remaining-large.stable {
    color: var(--neon-green);
}

.time-remaining-large.warning {
    color: var(--neon-yellow);
}

.time-remaining-large.critical {
    color: var(--neon-red);
    animation: pulse 1s infinite;
}

.action-buttons {
    display: flex;
    gap: 15px;
    margin-top: 20px;
}

.btn-large {
    flex: 1;
    background: linear-gradient(135deg, var(--neon-blue), var(--neon-purple));
    border: none;
    border-radius: 12px;
    padding: 15px 20px;
    color: white;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition-smooth);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    position: relative;
    overflow: hidden;
}

.btn-large:hover {
    transform: translateY(-2px);
    box-shadow: var(--glow-intensity) rgba(0, 212, 255, 0.6);
}

.btn-large.acknowledge {
    background: linear-gradient(135deg, var(--neon-green), var(--neon-blue));
}

.btn-large.acknowledge:hover {
    box-shadow: var(--glow-intensity) rgba(0, 255, 136, 0.6);
}

.alert-panel {
    background: var(--bg-card);
    border: 1px solid var(--neon-red);
    border-radius: 12px;
    padding: 20px;
    margin-top: 20px;
}

.alert-panel h4 {
    color: var(--neon-red);
    margin-bottom: 15px;
    font-size: 16px;
}

.alert-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 0;
    border-bottom: 1px solid rgba(255, 51, 102, 0.2);
}

.alert-item:last-child {
    border-bottom: none;
}

.alert-item i {
    color: var(--neon-red);
}

.alert-time {
    margin-left: auto;
    font-size: 12px;
    color: var(--text-muted);
}

.alert-content {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 1;
}

.alert-close {
    background: none;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    padding: 4px;
    border-radius: 4px;
    transition: var(--transition-smooth);
}

.alert-close:hover {
    color: var(--text-primary);
    background: rgba(255, 255, 255, 0.1);
}

.ripple-effect {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple 0.6s linear;
    pointer-events: none;
    top: 50%;
    left: 50%;
    width: 100px;
    height: 100px;
    margin-left: -50px;
    margin-top: -50px;
}

@keyframes ripple {
    to {
        transform: scale(4);
        opacity: 0;
    }
}

@media (max-width: 900px) {
    .detail-grid {
        grid-template-columns: 1fr;
        gap: 20px;
    }
    
    .vitals-grid {
        grid-template-columns: 1fr;
        gap: 10px;
    }
}
</style>
`;

// Inject enhanced styles
document.head.insertAdjacentHTML('beforeend', enhancedStyles);