class HackaholicsDigiPrescriber {
    constructor() {
        this.selectedPatient = null;
        this.prescriptionHistory = [];
        this.redoHistory = [];
        this.prescriptionIdCounter = 1;
        this.charts = {};
        this.selectedDosage = '';
        this.selectedFrequency = '';
        
        // Load data from provided JSON with updated medical theme colors
        this.patients = this.initializePatients();
        this.medicineCategories = this.initializeMedicineCategories();
        this.analyticsData = this.initializeAnalyticsData();
        
        this.init();
    }

    initializePatients() {
        return [
            {
                id: 1,
                name: "Alice Johnson",
                age: 34,
                gender: "Female",
                condition: "Hypertension",
                status: "follow-up",
                lastVisit: "January 23, 2025",
                nextAppointment: "January 25, 2025 2:00 PM",
                allergies: ["Penicillin", "Shellfish"],
                emergencyContact: "John Johnson (555-0101)",
                insurance: "Blue Cross Blue Shield",
                medicalId: "BC-4429887",
                avatar: "AJ",
                color: "#e11d48",
                prescriptions: [
                    {
                        id: 101,
                        medicine: "Lisinopril",
                        dosage: "10mg",
                        frequency: "Once daily",
                        duration: "30 days",
                        category: "Cardiac",
                        categoryColor: "#FF4D4F",
                        notes: "Take with food, monitor blood pressure",
                        prescribedDate: "January 20, 2025",
                        status: "active",
                        refillDue: "February 19, 2025"
                    }
                ],
                timeline: [
                    {date: "January 23, 2025", type: "appointment", title: "Routine Check-up", details: "BP: 140/90, Weight: 65kg"},
                    {date: "January 20, 2025", type: "prescription", title: "Lisinopril Prescribed", details: "10mg once daily"},
                    {date: "January 10, 2025", type: "lab", title: "Blood Work", details: "Cholesterol panel, CBC"}
                ]
            },
            {
                id: 2,
                name: "Bob Smith",
                age: 28,
                gender: "Male",
                condition: "Type 2 Diabetes",
                status: "critical",
                lastVisit: "January 24, 2025",
                nextAppointment: "January 26, 2025 10:00 AM",
                allergies: ["Sulfa drugs"],
                emergencyContact: "Mary Smith (555-0102)",
                insurance: "Aetna Health",
                medicalId: "AH-5547293",
                avatar: "BS",
                color: "#2563eb",
                prescriptions: [
                    {
                        id: 102,
                        medicine: "Metformin",
                        dosage: "1000mg",
                        frequency: "Twice daily",
                        duration: "90 days",
                        category: "Diabetes",
                        categoryColor: "#7c3aed",
                        notes: "Take with meals, monitor blood sugar",
                        prescribedDate: "January 22, 2025",
                        status: "active",
                        refillDue: "April 22, 2025"
                    }
                ],
                timeline: [
                    {date: "January 24, 2025", type: "appointment", title: "Diabetes Follow-up", details: "HbA1c: 8.2%, BP: 135/88"},
                    {date: "January 22, 2025", type: "prescription", title: "Metformin & Insulin Prescribed", details: "Adjusted insulin dosage"},
                    {date: "January 15, 2025", type: "lab", title: "HbA1c Test", details: "Quarterly diabetes monitoring"}
                ]
            },
            {
                id: 3,
                name: "Charlie Brown",
                age: 45,
                gender: "Male",
                condition: "Rheumatoid Arthritis",
                status: "stable",
                lastVisit: "January 20, 2025",
                nextAppointment: "February 20, 2025 3:30 PM",
                allergies: ["NSAIDs"],
                emergencyContact: "Lucy Brown (555-0103)",
                insurance: "United Healthcare",
                medicalId: "UH-8829441",
                avatar: "CB",
                color: "#7c3aed",
                prescriptions: [
                    {
                        id: 104,
                        medicine: "Methotrexate",
                        dosage: "15mg",
                        frequency: "Once weekly",
                        duration: "90 days",
                        category: "Immunosuppressant",
                        categoryColor: "#8b5cf6",
                        notes: "Take with folic acid, avoid alcohol",
                        prescribedDate: "January 18, 2025",
                        status: "active",
                        refillDue: "April 18, 2025"
                    }
                ],
                timeline: [
                    {date: "January 20, 2025", type: "appointment", title: "Arthritis Check-up", details: "Joint pain improved, no swelling"},
                    {date: "January 18, 2025", type: "prescription", title: "Methotrexate Refill", details: "15mg weekly dose maintained"},
                    {date: "January 5, 2025", type: "lab", title: "Liver Function Test", details: "Monitoring for methotrexate effects"}
                ]
            },
            {
                id: 4,
                name: "Diana Wilson",
                age: 52,
                gender: "Female",
                condition: "Chronic Migraine",
                status: "new",
                lastVisit: "January 25, 2025",
                nextAppointment: "February 8, 2025 1:00 PM",
                allergies: ["Codeine", "Latex"],
                emergencyContact: "Robert Wilson (555-0104)",
                insurance: "Cigna Health",
                medicalId: "CH-2247856",
                avatar: "DW",
                color: "#059669",
                prescriptions: [],
                timeline: [
                    {date: "January 25, 2025", type: "appointment", title: "Initial Consultation", details: "New patient, chronic migraines 3x/week"}
                ]
            },
            {
                id: 5,
                name: "Eva Martinez",
                age: 29,
                gender: "Female",
                condition: "Anxiety Disorder",
                status: "follow-up",
                lastVisit: "January 22, 2025",
                nextAppointment: "February 5, 2025 11:00 AM",
                allergies: ["None known"],
                emergencyContact: "Carlos Martinez (555-0105)",
                insurance: "Kaiser Permanente",
                medicalId: "KP-7743329",
                avatar: "EM",
                color: "#dc2626",
                prescriptions: [],
                timeline: [
                    {date: "January 22, 2025", type: "appointment", title: "Anxiety Follow-up", details: "Symptoms improving, tolerating medication well"},
                    {date: "January 8, 2025", type: "appointment", title: "Initial Mental Health Consultation", details: "Anxiety symptoms assessment"}
                ]
            },
            {
                id: 6,
                name: "Frank Thompson",
                age: 67,
                gender: "Male",
                condition: "COPD",
                status: "critical",
                lastVisit: "January 24, 2025",
                nextAppointment: "January 26, 2025 9:00 AM",
                allergies: ["Aspirin"],
                emergencyContact: "Helen Thompson (555-0106)",
                insurance: "Medicare",
                medicalId: "MC-9981557",
                avatar: "FT",
                color: "#f59e0b",
                prescriptions: [],
                timeline: [
                    {date: "January 24, 2025", type: "appointment", title: "COPD Exacerbation", details: "Increased shortness of breath, wheezing"},
                    {date: "January 10, 2025", type: "lab", title: "Pulmonary Function Test", details: "Monitoring COPD progression"}
                ]
            },
            {
                id: 7,
                name: "Grace Lee",
                age: 38,
                gender: "Female",
                condition: "Hypothyroidism",
                status: "stable",
                lastVisit: "January 18, 2025",
                nextAppointment: "April 18, 2025 2:30 PM",
                allergies: ["Iodine"],
                emergencyContact: "David Lee (555-0107)",
                insurance: "Blue Cross Blue Shield",
                medicalId: "BC-4471983",
                avatar: "GL",
                color: "#8b5cf6",
                prescriptions: [],
                timeline: [
                    {date: "January 18, 2025", type: "appointment", title: "Thyroid Follow-up", details: "TSH levels normalized, feeling energetic"},
                    {date: "January 5, 2025", type: "lab", title: "Thyroid Function Panel", details: "TSH, T3, T4 levels"}
                ]
            },
            {
                id: 8,
                name: "Henry Clark",
                age: 55,
                gender: "Male",
                condition: "Hypertension & High Cholesterol",
                status: "follow-up",
                lastVisit: "January 21, 2025",
                nextAppointment: "February 21, 2025 4:00 PM",
                allergies: ["Statins"],
                emergencyContact: "Patricia Clark (555-0108)",
                insurance: "Humana",
                medicalId: "HM-6634771",
                avatar: "HC",
                color: "#10b981",
                prescriptions: [],
                timeline: [
                    {date: "January 21, 2025", type: "appointment", title: "Cardiovascular Follow-up", details: "BP: 132/84, cholesterol levels improving"},
                    {date: "January 8, 2025", type: "lab", title: "Lipid Panel", details: "Cholesterol monitoring"}
                ]
            }
        ];
    }

    initializeMedicineCategories() {
        return {
            "Antibiotics": {
                color: "#10b981",
                medicines: ["Amoxicillin", "Azithromycin", "Ciprofloxacin", "Doxycycline", "Cephalexin"],
                commonDosages: ["250mg", "500mg", "750mg", "1000mg"],
                warnings: ["Complete full course", "May cause stomach upset", "Avoid dairy with some types"]
            },
            "Pain Relief": {
                color: "#4A90E2",
                medicines: ["Paracetamol", "Ibuprofen", "Aspirin", "Naproxen", "Diclofenac"],
                commonDosages: ["200mg", "400mg", "500mg", "800mg"],
                warnings: ["Take with food", "Monitor for stomach irritation", "Check kidney function"]
            },
            "Cardiac": {
                color: "#FF4D4F",
                medicines: ["Lisinopril", "Metoprolol", "Amlodipine", "Atorvastatin", "Ezetimibe"],
                commonDosages: ["2.5mg", "5mg", "10mg", "20mg", "40mg"],
                warnings: ["Monitor blood pressure", "Check liver function", "Watch for muscle pain"]
            },
            "Diabetes": {
                color: "#7c3aed",
                medicines: ["Metformin", "Insulin Glargine", "Glipizide", "Acarbose", "Sitagliptin"],
                commonDosages: ["500mg", "850mg", "1000mg", "25mg", "100mg"],
                warnings: ["Monitor blood sugar", "Take with meals", "Watch for hypoglycemia"]
            },
            "Vitamins": {
                color: "#f59e0b",
                medicines: ["Vitamin D3", "Vitamin B12", "Vitamin C", "Multivitamin", "Folic Acid"],
                commonDosages: ["1000 IU", "2000 IU", "500mg", "1000mg", "5mg"],
                warnings: ["Take with food for better absorption", "Store in cool, dry place"]
            },
            "Respiratory": {
                color: "#06b6d4",
                medicines: ["Albuterol Inhaler", "Fluticasone", "Montelukast", "Theophylline"],
                commonDosages: ["2 puffs", "100mcg", "10mg", "200mg"],
                warnings: ["Rinse mouth after inhalers", "Monitor for increased heart rate"]
            },
            "Neurological": {
                color: "#8b5cf6",
                medicines: ["Sumatriptan", "Gabapentin", "Topiramate", "Rizatriptan"],
                commonDosages: ["25mg", "50mg", "100mg", "300mg"],
                warnings: ["May cause drowsiness", "Avoid driving initially", "Monitor for mood changes"]
            },
            "Psychiatric": {
                color: "#ec4899",
                medicines: ["Sertraline", "Fluoxetine", "Escitalopram", "Lorazepam"],
                commonDosages: ["25mg", "50mg", "100mg", "0.5mg"],
                warnings: ["Takes 4-6 weeks for full effect", "Do not stop abruptly", "Monitor mood changes"]
            },
            "Endocrine": {
                color: "#84cc16",
                medicines: ["Levothyroxine", "Methimazole", "Prednisone", "Hydrocortisone"],
                commonDosages: ["25mcg", "50mcg", "75mcg", "100mcg", "5mg"],
                warnings: ["Take on empty stomach", "Monitor hormone levels", "Avoid calcium supplements"]
            }
        };
    }

    initializeAnalyticsData() {
        return {
            prescriptionTrends: {
                daily: [12, 15, 8, 22, 19, 25, 18, 16, 21, 14, 28, 20, 17, 19],
                labels: ["Jan 12", "Jan 13", "Jan 14", "Jan 15", "Jan 16", "Jan 17", "Jan 18", "Jan 19", "Jan 20", "Jan 21", "Jan 22", "Jan 23", "Jan 24", "Jan 25"]
            },
            topMedicines: [
                {name: "Paracetamol", count: 45, percentage: 15.2},
                {name: "Amoxicillin", count: 32, percentage: 10.8},
                {name: "Lisinopril", count: 28, percentage: 9.4},
                {name: "Metformin", count: 25, percentage: 8.4},
                {name: "Vitamin D3", count: 22, percentage: 7.4}
            ],
            categoryDistribution: {
                "Pain Relief": 35,
                "Antibiotics": 28,
                "Cardiac": 22,
                "Diabetes": 18,
                "Vitamins": 15,
                "Respiratory": 12,
                "Neurological": 8,
                "Psychiatric": 6
            }
        };
    }

    init() {
        this.setupEventListeners();
        this.renderPatientList();
        this.setupAutocomplete();
        this.startRealTimeClock();
        this.initializeAnalyticsCharts();
        this.setupFormInteractions();
        this.initializeNotifications();
        this.updateStats();
        
        // Auto-select first patient for demo
        setTimeout(() => {
            this.selectPatient(1);
        }, 500);
    }

    updateStats() {
        // Update quick stats
        document.getElementById('totalPatients').textContent = this.patients.length;
        
        const totalPrescriptions = this.patients.reduce((total, patient) => {
            return total + patient.prescriptions.length;
        }, 0);
        document.getElementById('totalPrescriptions').textContent = totalPrescriptions;
        
        const criticalCases = this.patients.filter(p => p.status === 'critical').length;
        document.getElementById('criticalCases').textContent = criticalCases;
        
        const followUps = this.patients.filter(p => p.status === 'follow-up').length;
        document.getElementById('followUpsPending').textContent = followUps;
    }

    setupEventListeners() {
        // Patient search and filtering
        document.getElementById('patientSearch')?.addEventListener('input', (e) => {
            this.filterPatients(e.target.value);
        });

        document.getElementById('patientFilter')?.addEventListener('change', (e) => {
            this.filterPatients(document.getElementById('patientSearch').value, e.target.value);
        });

        document.getElementById('patientSort')?.addEventListener('change', (e) => {
            this.sortPatients(e.target.value);
        });

        // Global search
        document.getElementById('globalSearch')?.addEventListener('input', (e) => {
            this.handleGlobalSearch(e.target.value);
        });

        // Prescription form
        document.getElementById('prescriptionForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handlePrescriptionSubmission();
        });

        // Undo/Redo
        document.getElementById('undoBtn')?.addEventListener('click', () => this.undoLastAction());
        document.getElementById('redoBtn')?.addEventListener('click', () => this.redoLastAction());

        // Medicine input for real-time preview
        document.getElementById('medicineName')?.addEventListener('input', () => {
            this.updatePrescriptionPreview();
            this.checkDrugInteractions();
        });

        // Notifications
        document.getElementById('notificationBtn')?.addEventListener('click', () => {
            this.toggleNotifications();
        });

        // Timeline controls
        document.getElementById('timelineFilter')?.addEventListener('change', () => {
            this.updateTimeline();
        });

        document.getElementById('timelineZoom')?.addEventListener('change', () => {
            this.updateTimeline();
        });

        // Modal interactions
        document.getElementById('closeInteractionModal')?.addEventListener('click', () => {
            this.hideModal('interactionModal');
        });

        document.getElementById('proceedAnyway')?.addEventListener('click', () => {
            this.proceedWithInteraction();
        });

        document.getElementById('adjustPrescription')?.addEventListener('click', () => {
            this.adjustForInteraction();
        });

        // Generate QR code
        document.getElementById('generateQR')?.addEventListener('click', () => {
            this.generateQRCode();
        });

        // Close toasts
        document.querySelectorAll('.toast-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.target.closest('.toast').classList.remove('show');
            });
        });

        // Click outside to close dropdowns
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.notifications-center')) {
                const dropdown = document.getElementById('notificationsDropdown');
                if (dropdown) dropdown.classList.remove('show');
            }
            if (!e.target.closest('.autocomplete-container')) {
                const suggestions = document.getElementById('medicineSuggestions');
                if (suggestions) suggestions.classList.remove('show');
            }
        });
    }

    setupFormInteractions() {
        // Quick prescribe buttons
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const medicine = e.target.dataset.medicine;
                const dosage = e.target.dataset.dosage;
                
                const medicineInput = document.getElementById('medicineName');
                if (medicineInput) {
                    medicineInput.value = medicine;
                    this.selectDosage(dosage);
                    this.updatePrescriptionPreview();
                }
            });
        });

        // Dosage pills - Fixed state management
        document.querySelectorAll('.pill-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.selectDosage(e.target.dataset.dosage);
            });
        });

        // Custom dosage
        const customDosage = document.getElementById('customDosage');
        if (customDosage) {
            customDosage.addEventListener('input', (e) => {
                if (e.target.value) {
                    this.selectDosage(e.target.value);
                }
            });
        }

        // Frequency schedule - Fixed state management
        document.querySelectorAll('.schedule-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.selectFrequency(e.target.dataset.frequency);
            });
        });

        // Duration input
        const durationInput = document.getElementById('duration');
        if (durationInput) {
            durationInput.addEventListener('input', () => {
                this.updatePrescriptionPreview();
            });
        }

        // Special instructions
        const instructionsInput = document.getElementById('specialInstructions');
        if (instructionsInput) {
            instructionsInput.addEventListener('input', () => {
                this.updatePrescriptionPreview();
            });
        }
    }

    setupAutocomplete() {
        const medicineInput = document.getElementById('medicineName');
        const suggestionsContainer = document.getElementById('medicineSuggestions');

        if (!medicineInput || !suggestionsContainer) return;

        medicineInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            if (query.length === 0) {
                suggestionsContainer.classList.remove('show');
                return;
            }

            const suggestions = this.getMedicineSuggestions(query);
            this.renderMedicineSuggestions(suggestions);
        });

        medicineInput.addEventListener('focus', (e) => {
            if (e.target.value) {
                const suggestions = this.getMedicineSuggestions(e.target.value.toLowerCase());
                this.renderMedicineSuggestions(suggestions);
            }
        });
    }

    getMedicineSuggestions(query) {
        const suggestions = [];
        
        Object.entries(this.medicineCategories).forEach(([category, data]) => {
            data.medicines.forEach(medicine => {
                if (medicine.toLowerCase().includes(query)) {
                    suggestions.push({
                        name: medicine,
                        category: category,
                        color: data.color
                    });
                }
            });
        });

        return suggestions.slice(0, 8);
    }

    renderMedicineSuggestions(suggestions) {
        const container = document.getElementById('medicineSuggestions');
        if (!container) return;
        
        if (suggestions.length === 0) {
            container.classList.remove('show');
            return;
        }

        container.innerHTML = suggestions.map(suggestion => `
            <div class="autocomplete-suggestion" data-medicine="${suggestion.name}">
                <div class="suggestion-name">${suggestion.name}</div>
                <div class="suggestion-category" style="color: ${suggestion.color}">${suggestion.category}</div>
            </div>
        `).join('');

        // Add click handlers
        container.querySelectorAll('.autocomplete-suggestion').forEach(item => {
            item.addEventListener('click', (e) => {
                const medicine = e.currentTarget.dataset.medicine;
                const medicineInput = document.getElementById('medicineName');
                if (medicineInput) {
                    medicineInput.value = medicine;
                    container.classList.remove('show');
                    this.updatePrescriptionPreview();
                    this.checkDrugInteractions();
                }
            });
        });

        container.classList.add('show');
    }

    renderPatientList() {
        const patientList = document.getElementById('patientList');
        if (!patientList) return;
        
        patientList.innerHTML = this.patients.map(patient => `
            <div class="patient-card ${patient.status}" data-patient-id="${patient.id}">
                <div class="patient-card-header">
                    <div class="patient-avatar-small" style="background-color: ${patient.color}">
                        ${patient.avatar}
                    </div>
                    <div class="patient-info-small">
                        <h5>${patient.name}</h5>
                        <div class="patient-meta-small">
                            <span class="status-indicator-small ${patient.status}"></span>
                            ${patient.age} • ${patient.condition}
                        </div>
                    </div>
                </div>
                <div style="font-size: 11px; color: var(--color-text-secondary); margin-top: 8px;">
                    Last visit: ${patient.lastVisit}
                </div>
            </div>
        `).join('');

        // Add click handlers
        patientList.querySelectorAll('.patient-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const patientId = parseInt(e.currentTarget.dataset.patientId);
                this.selectPatient(patientId);
            });
        });
    }

    selectPatient(patientId) {
        // Clear previous selection
        document.querySelectorAll('.patient-card').forEach(card => {
            card.classList.remove('selected');
        });

        // Select new patient
        const patientCard = document.querySelector(`[data-patient-id="${patientId}"]`);
        if (patientCard) {
            patientCard.classList.add('selected');
        }

        // Update selected patient
        this.selectedPatient = this.patients.find(p => p.id === patientId);
        
        if (this.selectedPatient) {
            this.updatePatientDetails();
            this.updateTimeline();
            this.renderActivePrescriptions();
            this.showToast(`Selected patient: ${this.selectedPatient.name}`, 'success');
        }
    }

    updatePatientDetails() {
        if (!this.selectedPatient) return;

        const header = document.getElementById('patientDetailsHeader');
        if (!header) return;
        
        // Update patient avatar and basic info
        const avatar = document.getElementById('selectedPatientAvatar');
        const name = document.getElementById('selectedPatientName');
        const age = document.getElementById('selectedPatientAge');
        const gender = document.getElementById('selectedPatientGender');
        const id = document.getElementById('selectedPatientId');
        const condition = document.getElementById('selectedPatientCondition');
        const lastVisit = document.getElementById('selectedPatientLastVisit');
        const nextAppt = document.getElementById('selectedPatientNextAppt');
        const allergies = document.getElementById('selectedPatientAllergies');
        const emergency = document.getElementById('selectedPatientEmergency');

        if (avatar) {
            avatar.textContent = this.selectedPatient.avatar;
            avatar.style.backgroundColor = this.selectedPatient.color;
        }
        if (name) name.textContent = this.selectedPatient.name;
        if (age) age.textContent = `${this.selectedPatient.age} years old`;
        if (gender) gender.textContent = this.selectedPatient.gender;
        if (id) id.textContent = this.selectedPatient.medicalId;
        if (condition) condition.textContent = this.selectedPatient.condition;
        if (lastVisit) lastVisit.textContent = this.selectedPatient.lastVisit;
        if (nextAppt) nextAppt.textContent = this.selectedPatient.nextAppointment;
        if (allergies) allergies.textContent = this.selectedPatient.allergies.join(', ');
        if (emergency) emergency.textContent = this.selectedPatient.emergencyContact;

        // Show the header
        header.style.display = 'block';
        setTimeout(() => header.classList.add('show'), 100);
    }

    updateTimeline() {
        const timelineContainer = document.getElementById('timelineContainer');
        if (!timelineContainer) return;

        if (!this.selectedPatient) {
            timelineContainer.innerHTML = `
                <div class="timeline-placeholder">
                    <i class="fas fa-user-clock"></i>
                    <p>Select a patient to view medical timeline</p>
                </div>
            `;
            return;
        }

        const filterSelect = document.getElementById('timelineFilter');
        const zoomSelect = document.getElementById('timelineZoom');
        const filter = filterSelect ? filterSelect.value : 'all';
        const zoom = zoomSelect ? zoomSelect.value : '1year';
        
        let events = this.selectedPatient.timeline || [];
        
        // Apply filter
        if (filter !== 'all') {
            events = events.filter(event => event.type === filter);
        }

        const timelineHTML = `
            <div class="timeline">
                ${events.map(event => `
                    <div class="timeline-event ${event.type}">
                        <div class="timeline-date">${event.date}</div>
                        <div class="timeline-title">${event.title}</div>
                        <div class="timeline-details">${event.details}</div>
                    </div>
                `).join('')}
            </div>
        `;

        timelineContainer.innerHTML = timelineHTML;
    }

    selectDosage(dosage) {
        // Clear all selections first
        document.querySelectorAll('.pill-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Find and select the correct button
        const pillBtn = document.querySelector(`[data-dosage="${dosage}"]`);
        if (pillBtn) {
            pillBtn.classList.add('selected');
        }
        
        // Update stored values
        this.selectedDosage = dosage;
        const hiddenInput = document.getElementById('selectedDosage');
        if (hiddenInput) {
            hiddenInput.value = dosage;
        }
        
        // Clear custom dosage if a preset was selected
        const customDosage = document.getElementById('customDosage');
        if (customDosage && pillBtn) {
            customDosage.value = '';
        }
        
        this.updatePrescriptionPreview();
    }

    selectFrequency(frequency) {
        // Clear all selections first
        document.querySelectorAll('.schedule-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Find and select the correct button
        const scheduleBtn = document.querySelector(`[data-frequency="${frequency}"]`);
        if (scheduleBtn) {
            scheduleBtn.classList.add('selected');
        }
        
        // Update stored values
        this.selectedFrequency = frequency;
        const hiddenInput = document.getElementById('selectedFrequency');
        if (hiddenInput) {
            hiddenInput.value = frequency;
        }
        
        this.updatePrescriptionPreview();
    }

    updatePrescriptionPreview() {
        const medicineInput = document.getElementById('medicineName');
        const durationInput = document.getElementById('duration');
        const instructionsInput = document.getElementById('specialInstructions');
        const previewElement = document.getElementById('prescriptionPreview');
        
        if (!medicineInput || !previewElement) return;

        const medicineName = medicineInput.value;
        const dosage = this.selectedDosage || document.getElementById('customDosage')?.value || '';
        const frequency = this.selectedFrequency;
        const duration = durationInput ? durationInput.value : '';
        const instructions = instructionsInput ? instructionsInput.value : '';

        if (!medicineName || !dosage || !frequency || !duration) {
            previewElement.style.display = 'none';
            return;
        }

        const previewContent = `
            <div style="text-align: center; margin-bottom: 16px;">
                <h4>Hackaholics Digi Prescriber</h4>
                <p>Dr. Sarah Johnson - Internal Medicine</p>
                <p>License: MD-12345</p>
            </div>
            <hr style="margin: 16px 0; border: none; border-top: 1px solid var(--color-border);">
            <div style="margin-bottom: 16px;">
                <strong>Patient:</strong> ${this.selectedPatient ? this.selectedPatient.name : 'No patient selected'}<br>
                <strong>Date:</strong> ${new Date().toLocaleDateString()}<br>
                <strong>Medical ID:</strong> ${this.selectedPatient ? this.selectedPatient.medicalId : ''}
            </div>
            <hr style="margin: 16px 0; border: none; border-top: 1px solid var(--color-border);">
            <div style="margin-bottom: 16px;">
                <strong>Rx</strong><br>
                <strong>${medicineName}</strong> ${dosage}<br>
                <strong>Sig:</strong> ${frequency} for ${duration} days<br>
                ${instructions ? `<strong>Instructions:</strong> ${instructions}<br>` : ''}
            </div>
            <hr style="margin: 16px 0; border: none; border-top: 1px solid var(--color-border);">
            <div style="text-align: center; font-size: 12px;">
                <p>Dispense as written • No substitutions</p>
                <p>Dr. Sarah Johnson • ${new Date().toLocaleString()}</p>
            </div>
        `;

        const previewContentElement = previewElement.querySelector('.preview-content');
        if (previewContentElement) {
            previewContentElement.innerHTML = previewContent;
        }
        previewElement.style.display = 'block';
    }

    checkDrugInteractions() {
        if (!this.selectedPatient) return;

        const medicineInput = document.getElementById('medicineName');
        const alertsElement = document.getElementById('interactionAlerts');
        
        if (!medicineInput || !alertsElement) return;

        const currentMedicine = medicineInput.value.toLowerCase();
        if (!currentMedicine) {
            alertsElement.style.display = 'none';
            return;
        }

        // Check for interactions with existing prescriptions
        const existingMedicines = this.selectedPatient.prescriptions.map(p => p.medicine.toLowerCase());
        const hasInteraction = this.checkForInteractions(currentMedicine, existingMedicines);

        if (hasInteraction) {
            const interactionMessage = this.getInteractionMessage(currentMedicine, hasInteraction);
            const messageElement = document.getElementById('interactionMessage');
            if (messageElement) {
                messageElement.textContent = interactionMessage;
            }
            alertsElement.style.display = 'block';
        } else {
            alertsElement.style.display = 'none';
        }
    }

    checkForInteractions(newMedicine, existingMedicines) {
        // Simplified interaction checking logic
        const interactions = {
            'lisinopril': ['metformin'],
            'metformin': ['lisinopril'],
            'warfarin': ['aspirin', 'ibuprofen'],
            'aspirin': ['warfarin']
        };

        for (const existing of existingMedicines) {
            if (interactions[newMedicine] && interactions[newMedicine].includes(existing)) {
                return existing;
            }
        }

        return null;
    }

    getInteractionMessage(newMedicine, existingMedicine) {
        return `Potential interaction between ${newMedicine} and ${existingMedicine}. Please review dosages and monitor patient closely.`;
    }

    handlePrescriptionSubmission() {
        if (!this.selectedPatient) {
            this.showToast('Please select a patient first', 'error');
            return;
        }

        const medicineInput = document.getElementById('medicineName');
        const durationInput = document.getElementById('duration');
        const instructionsInput = document.getElementById('specialInstructions');

        if (!medicineInput || !durationInput) {
            this.showToast('Form elements not found', 'error');
            return;
        }

        const medicineName = medicineInput.value.trim();
        const dosage = this.selectedDosage || document.getElementById('customDosage')?.value || '';
        const frequency = this.selectedFrequency;
        const duration = parseInt(durationInput.value);
        const instructions = instructionsInput ? instructionsInput.value.trim() : '';

        if (!medicineName || !dosage || !frequency || !duration) {
            this.showToast('Please fill in all required fields', 'error');
            return;
        }

        // Check for drug interactions
        const existingMedicines = this.selectedPatient.prescriptions.map(p => p.medicine.toLowerCase());
        const interaction = this.checkForInteractions(medicineName.toLowerCase(), existingMedicines);

        if (interaction) {
            this.showInteractionModal(medicineName, interaction);
            return;
        }

        this.addPrescription(medicineName, dosage, frequency, duration, instructions);
    }

    showInteractionModal(newMedicine, existingMedicine) {
        const drug1Element = document.getElementById('interactionDrug1');
        const drug2Element = document.getElementById('interactionDrug2');
        const descriptionElement = document.getElementById('interactionDescription');
        
        if (drug1Element) drug1Element.textContent = existingMedicine;
        if (drug2Element) drug2Element.textContent = newMedicine;
        if (descriptionElement) {
            descriptionElement.textContent = 'These medications may interact and require careful monitoring or dosage adjustment.';
        }
        
        this.showModal('interactionModal');
    }

    proceedWithInteraction() {
        this.hideModal('interactionModal');
        
        const medicineInput = document.getElementById('medicineName');
        const durationInput = document.getElementById('duration');
        const instructionsInput = document.getElementById('specialInstructions');

        if (!medicineInput || !durationInput) return;

        const medicineName = medicineInput.value.trim();
        const dosage = this.selectedDosage || document.getElementById('customDosage')?.value || '';
        const frequency = this.selectedFrequency;
        const duration = parseInt(durationInput.value);
        const instructions = instructionsInput ? instructionsInput.value.trim() : '';

        this.addPrescription(medicineName, dosage, frequency, duration, instructions, true);
    }

    adjustForInteraction() {
        this.hideModal('interactionModal');
        this.showToast('Please adjust the prescription to avoid interactions', 'warning');
        
        // Focus back on medicine input
        const medicineInput = document.getElementById('medicineName');
        if (medicineInput) {
            medicineInput.focus();
        }
    }

    addPrescription(medicineName, dosage, frequency, duration, instructions, overrideInteraction = false) {
        const category = this.findMedicineCategory(medicineName);
        
        const prescription = {
            id: this.prescriptionIdCounter++,
            medicine: medicineName,
            dosage: dosage,
            frequency: frequency,
            duration: duration,
            category: category.name,
            categoryColor: category.color,
            notes: instructions || 'No special instructions',
            prescribedDate: new Date().toLocaleDateString(),
            prescribedTime: new Date().toLocaleTimeString(),
            status: 'active',
            refillDue: new Date(Date.now() + duration * 24 * 60 * 60 * 1000).toLocaleDateString(),
            interactionOverride: overrideInteraction
        };

        // Save current state for undo
        this.prescriptionHistory.push({
            action: 'add',
            patientId: this.selectedPatient.id,
            prescription: {...prescription}
        });
        this.redoHistory = []; // Clear redo history
        
        // Add to patient's prescriptions
        this.selectedPatient.prescriptions.push(prescription);
        
        // Add to timeline
        this.selectedPatient.timeline.unshift({
            date: new Date().toLocaleDateString(),
            type: 'prescription',
            title: `${medicineName} Prescribed`,
            details: `${dosage} ${frequency} for ${duration} days`
        });

        // Update UI
        this.renderActivePrescriptions();
        this.updateTimeline();
        this.clearForm();
        this.updateUndoRedoButtons();
        this.updateStats();
        
        // Success feedback
        this.showToast(`${medicineName} prescribed successfully!`, 'success');
        
        // Update analytics (simplified)
        this.updateAnalytics();
    }

    findMedicineCategory(medicineName) {
        for (const [categoryName, categoryData] of Object.entries(this.medicineCategories)) {
            if (categoryData.medicines.some(med => med.toLowerCase() === medicineName.toLowerCase())) {
                return {
                    name: categoryName,
                    color: categoryData.color
                };
            }
        }
        
        return {
            name: 'Other',
            color: '#6b7280'
        };
    }

    renderActivePrescriptions() {
        if (!this.selectedPatient) return;

        const prescriptions = this.selectedPatient.prescriptions;
        const container = document.getElementById('prescriptionsGrid');
        const section = document.getElementById('activePrescriptions');
        const countBadge = document.getElementById('prescriptionCount');

        if (!container || !section) return;

        if (prescriptions.length === 0) {
            section.style.display = 'none';
            return;
        }

        section.style.display = 'block';
        if (countBadge) {
            countBadge.textContent = prescriptions.length;
        }

        container.innerHTML = prescriptions.map((prescription, index) => `
            <div class="prescription-card" style="animation-delay: ${index * 0.1}s; border-left-color: ${prescription.categoryColor};">
                <div class="prescription-header">
                    <div>
                        <div class="medicine-name-large">${prescription.medicine}</div>
                        <span class="medicine-category-tag" style="background-color: ${prescription.categoryColor}">
                            ${prescription.category}
                        </span>
                    </div>
                </div>
                
                <div class="prescription-details-grid">
                    <div class="prescription-detail">
                        <div class="detail-label-small">Dosage</div>
                        <div class="detail-value-large">${prescription.dosage}</div>
                    </div>
                    <div class="prescription-detail">
                        <div class="detail-label-small">Frequency</div>
                        <div class="detail-value-large">${prescription.frequency}</div>
                    </div>
                    <div class="prescription-detail">
                        <div class="detail-label-small">Duration</div>
                        <div class="detail-value-large">${prescription.duration} days</div>
                    </div>
                </div>
                
                ${prescription.notes !== 'No special instructions' ? `
                    <div class="prescription-notes">
                        <strong>Instructions:</strong> ${prescription.notes}
                    </div>
                ` : ''}
                
                <div class="prescription-actions">
                    <div class="prescription-date">
                        Prescribed: ${prescription.prescribedDate}
                    </div>
                    <div class="action-buttons">
                        <button class="btn btn-outline btn-sm" onclick="hackaholicsApp.editPrescription(${prescription.id})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn btn-outline btn-sm" onclick="hackaholicsApp.removePrescription(${prescription.id})" style="color: #FF6B6B; border-color: #FF6B6B;">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    removePrescription(prescriptionId) {
        if (!this.selectedPatient) return;

        const prescriptionIndex = this.selectedPatient.prescriptions.findIndex(p => p.id === prescriptionId);
        if (prescriptionIndex === -1) return;

        const prescription = this.selectedPatient.prescriptions[prescriptionIndex];
        
        // Save for undo
        this.prescriptionHistory.push({
            action: 'remove',
            patientId: this.selectedPatient.id,
            prescription: {...prescription},
            index: prescriptionIndex
        });
        this.redoHistory = [];

        // Remove prescription
        this.selectedPatient.prescriptions.splice(prescriptionIndex, 1);
        
        // Update UI
        this.renderActivePrescriptions();
        this.updateUndoRedoButtons();
        this.updateStats();
        this.showToast(`${prescription.medicine} removed from prescription`, 'success');
    }

    editPrescription(prescriptionId) {
        const prescription = this.selectedPatient.prescriptions.find(p => p.id === prescriptionId);
        if (!prescription) return;

        // Populate form with existing values
        const medicineInput = document.getElementById('medicineName');
        const durationInput = document.getElementById('duration');
        const instructionsInput = document.getElementById('specialInstructions');

        if (medicineInput) medicineInput.value = prescription.medicine;
        this.selectDosage(prescription.dosage);
        this.selectFrequency(prescription.frequency);
        if (durationInput) durationInput.value = prescription.duration;
        if (instructionsInput) {
            instructionsInput.value = prescription.notes === 'No special instructions' ? '' : prescription.notes;
        }

        // Remove the prescription temporarily (it will be re-added when form is submitted)
        this.removePrescription(prescriptionId);
        
        this.showToast(`Editing ${prescription.medicine} - make changes and resubmit`, 'info');
    }

    undoLastAction() {
        if (this.prescriptionHistory.length === 0) return;

        const lastAction = this.prescriptionHistory.pop();
        this.redoHistory.push(lastAction);

        const patient = this.patients.find(p => p.id === lastAction.patientId);
        if (!patient) return;

        if (lastAction.action === 'add') {
            // Remove the added prescription
            const index = patient.prescriptions.findIndex(p => p.id === lastAction.prescription.id);
            if (index !== -1) {
                patient.prescriptions.splice(index, 1);
            }
        } else if (lastAction.action === 'remove') {
            // Re-add the removed prescription
            patient.prescriptions.splice(lastAction.index, 0, lastAction.prescription);
        }

        if (patient.id === this.selectedPatient?.id) {
            this.renderActivePrescriptions();
        }

        this.updateUndoRedoButtons();
        this.updateStats();
        this.showToast('Action undone', 'success');
    }

    redoLastAction() {
        if (this.redoHistory.length === 0) return;

        const action = this.redoHistory.pop();
        this.prescriptionHistory.push(action);

        const patient = this.patients.find(p => p.id === action.patientId);
        if (!patient) return;

        if (action.action === 'add') {
            // Re-add the prescription
            patient.prescriptions.push(action.prescription);
        } else if (action.action === 'remove') {
            // Remove the prescription again
            const index = patient.prescriptions.findIndex(p => p.id === action.prescription.id);
            if (index !== -1) {
                patient.prescriptions.splice(index, 1);
            }
        }

        if (patient.id === this.selectedPatient?.id) {
            this.renderActivePrescriptions();
        }

        this.updateUndoRedoButtons();
        this.updateStats();
        this.showToast('Action redone', 'success');
    }

    updateUndoRedoButtons() {
        const undoBtn = document.getElementById('undoBtn');
        const redoBtn = document.getElementById('redoBtn');
        
        if (undoBtn) undoBtn.disabled = this.prescriptionHistory.length === 0;
        if (redoBtn) redoBtn.disabled = this.redoHistory.length === 0;
    }

    clearForm() {
        const form = document.getElementById('prescriptionForm');
        if (form) form.reset();
        
        document.querySelectorAll('.pill-btn, .schedule-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        this.selectedDosage = '';
        this.selectedFrequency = '';
        
        const hiddenInputs = ['selectedDosage', 'selectedFrequency'];
        hiddenInputs.forEach(id => {
            const input = document.getElementById(id);
            if (input) input.value = '';
        });
        
        const customDosage = document.getElementById('customDosage');
        if (customDosage) customDosage.value = '';
        
        const previewElement = document.getElementById('prescriptionPreview');
        if (previewElement) previewElement.style.display = 'none';
        
        const alertsElement = document.getElementById('interactionAlerts');
        if (alertsElement) alertsElement.style.display = 'none';
    }

    filterPatients(query, statusFilter = 'all') {
        const filteredPatients = this.patients.filter(patient => {
            const matchesQuery = !query || 
                patient.name.toLowerCase().includes(query.toLowerCase()) ||
                patient.condition.toLowerCase().includes(query.toLowerCase()) ||
                patient.medicalId.toLowerCase().includes(query.toLowerCase());
            
            const matchesStatus = statusFilter === 'all' || patient.status === statusFilter;
            
            return matchesQuery && matchesStatus;
        });

        this.renderFilteredPatients(filteredPatients);
    }

    renderFilteredPatients(patients) {
        const patientList = document.getElementById('patientList');
        if (!patientList) return;
        
        patientList.innerHTML = patients.map(patient => `
            <div class="patient-card ${patient.status}" data-patient-id="${patient.id}">
                <div class="patient-card-header">
                    <div class="patient-avatar-small" style="background-color: ${patient.color}">
                        ${patient.avatar}
                    </div>
                    <div class="patient-info-small">
                        <h5>${patient.name}</h5>
                        <div class="patient-meta-small">
                            <span class="status-indicator-small ${patient.status}"></span>
                            ${patient.age} • ${patient.condition}
                        </div>
                    </div>
                </div>
                <div style="font-size: 11px; color: var(--color-text-secondary); margin-top: 8px;">
                    Last visit: ${patient.lastVisit}
                </div>
            </div>
        `).join('');

        // Re-add click handlers
        patientList.querySelectorAll('.patient-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const patientId = parseInt(e.currentTarget.dataset.patientId);
                this.selectPatient(patientId);
            });
        });
    }

    sortPatients(sortBy) {
        let sortedPatients = [...this.patients];
        
        switch (sortBy) {
            case 'name':
                sortedPatients.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'lastVisit':
                sortedPatients.sort((a, b) => new Date(b.lastVisit) - new Date(a.lastVisit));
                break;
            case 'priority':
                const priorityOrder = { 'critical': 0, 'new': 1, 'follow-up': 2, 'stable': 3 };
                sortedPatients.sort((a, b) => priorityOrder[a.status] - priorityOrder[b.status]);
                break;
        }
        
        this.patients = sortedPatients;
        this.renderPatientList();
    }

    handleGlobalSearch(query) {
        if (!query) return;

        // In a real app, this would search across patients, medicines, etc.
        this.filterPatients(query);
        
        if (query.length > 2) {
            this.showToast(`Searching for: ${query}`, 'info');
        }
    }

    startRealTimeClock() {
        const updateClock = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const dateString = now.toLocaleDateString([], { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
            });
            
            const timeElement = document.getElementById('currentTime');
            const dateElement = document.getElementById('currentDate');
            
            if (timeElement) timeElement.textContent = timeString;
            if (dateElement) dateElement.textContent = dateString;
        };

        updateClock();
        setInterval(updateClock, 1000);
    }

    initializeAnalyticsCharts() {
        // Wait for Chart.js to be loaded
        if (typeof Chart === 'undefined') {
            setTimeout(() => this.initializeAnalyticsCharts(), 500);
            return;
        }

        this.createPrescriptionTrendsChart();
        this.createTopMedicinesChart();
        this.createCategoryChart();
    }

    createPrescriptionTrendsChart() {
        const canvas = document.getElementById('prescriptionTrendsChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        this.charts.trends = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.analyticsData.prescriptionTrends.labels,
                datasets: [{
                    label: 'Daily Prescriptions',
                    data: this.analyticsData.prescriptionTrends.daily,
                    borderColor: '#4A90E2',
                    backgroundColor: 'rgba(74, 144, 226, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(26, 26, 46, 0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    createTopMedicinesChart() {
        const canvas = document.getElementById('topMedicinesChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        this.charts.topMedicines = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.analyticsData.topMedicines.map(m => m.name),
                datasets: [{
                    label: 'Prescriptions',
                    data: this.analyticsData.topMedicines.map(m => m.count),
                    backgroundColor: [
                        '#1FB8CD',
                        '#FFC185', 
                        '#B4413C',
                        '#ECEBD5',
                        '#5D878F'
                    ],
                    borderRadius: 6,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(26, 26, 46, 0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    createCategoryChart() {
        const canvas = document.getElementById('categoryChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        this.charts.category = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(this.analyticsData.categoryDistribution),
                datasets: [{
                    data: Object.values(this.analyticsData.categoryDistribution),
                    backgroundColor: [
                        '#1FB8CD',
                        '#FFC185',
                        '#B4413C',
                        '#ECEBD5',
                        '#5D878F',
                        '#DB4545',
                        '#D2BA4C',
                        '#964325'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: {
                                size: 11
                            }
                        }
                    }
                }
            }
        });
    }

    updateAnalytics() {
        // Simplified analytics update - in a real app, this would recalculate from actual data
        if (this.charts.trends) {
            const lastValue = this.analyticsData.prescriptionTrends.daily[this.analyticsData.prescriptionTrends.daily.length - 1];
            this.analyticsData.prescriptionTrends.daily[this.analyticsData.prescriptionTrends.daily.length - 1] = lastValue + 1;
            this.charts.trends.update();
        }
    }

    toggleNotifications() {
        const dropdown = document.getElementById('notificationsDropdown');
        if (dropdown) {
            dropdown.classList.toggle('show');
        }
    }

    initializeNotifications() {
        // Update notification badge
        const criticalCases = this.patients.filter(p => p.status === 'critical').length;
        const followUps = this.patients.filter(p => p.status === 'follow-up').length;
        
        const badge = document.getElementById('notificationBadge');
        if (badge) {
            badge.textContent = criticalCases + (followUps > 0 ? 1 : 0);
        }
    }

    generateQRCode() {
        // In a real app, this would generate an actual QR code
        this.showToast('QR Code generated for prescription verification', 'success');
    }

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            setTimeout(() => modal.classList.add('show'), 10);
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.classList.add('hidden'), 300);
        }
    }

    showToast(message, type = 'success') {
        const toastId = type === 'success' ? 'successToast' : 'errorToast';
        const messageId = type === 'success' ? 'toastMessage' : 'errorToastMessage';
        
        const toast = document.getElementById(toastId);
        const messageElement = document.getElementById(messageId);
        
        if (toast && messageElement) {
            messageElement.textContent = message;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 4000);
        }
    }

    showLoading() {
        const loading = document.getElementById('loadingOverlay');
        if (loading) {
            loading.classList.add('show');
        }
    }

    hideLoading() {
        const loading = document.getElementById('loadingOverlay');
        if (loading) {
            loading.classList.remove('show');
        }
    }
}

// Initialize the application with new name
document.addEventListener('DOMContentLoaded', () => {
    window.hackaholicsApp = new HackaholicsDigiPrescriber();
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Z for undo
    if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        if (window.hackaholicsApp) {
            window.hackaholicsApp.undoLastAction();
        }
    }
    
    // Ctrl/Cmd + Shift + Z for redo
    if ((e.ctrlKey || e.metaKey) && e.key === 'z' && e.shiftKey) {
        e.preventDefault();
        if (window.hackaholicsApp) {
            window.hackaholicsApp.redoLastAction();
        }
    }
    
    // Ctrl/Cmd + K for global search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const globalSearch = document.getElementById('globalSearch');
        if (globalSearch) {
            globalSearch.focus();
        }
    }
    
    // ESC to close modals and dropdowns
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.show').forEach(modal => {
            modal.classList.remove('show');
            setTimeout(() => modal.classList.add('hidden'), 300);
        });
        
        document.querySelectorAll('.show').forEach(element => {
            if (element.classList.contains('notifications-dropdown') || 
                element.classList.contains('autocomplete-suggestions')) {
                element.classList.remove('show');
            }
        });
    }
});

// Add smooth scrolling and performance optimizations
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for timeline
    const timelineContainer = document.getElementById('timelineContainer');
    if (timelineContainer) {
        timelineContainer.style.scrollBehavior = 'smooth';
    }
    
    // Optimize form interactions
    const form = document.getElementById('prescriptionForm');
    if (form) {
        // Debounce form updates
        let updateTimeout;
        const debouncedUpdate = () => {
            clearTimeout(updateTimeout);
            updateTimeout = setTimeout(() => {
                if (window.hackaholicsApp) {
                    window.hackaholicsApp.updatePrescriptionPreview();
                    window.hackaholicsApp.checkDrugInteractions();
                }
            }, 300);
        };
        
        form.addEventListener('input', debouncedUpdate);
    }
    
    // Add focus management for accessibility
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            // Ensure proper focus ring visibility
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
});

// Performance monitoring (simplified)
window.addEventListener('load', () => {
    // Log performance metrics (in a real app, this would go to analytics)
    if ('performance' in window) {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log(`Hackaholics Digi Prescriber loaded in ${Math.round(perfData.loadEventEnd - perfData.loadEventStart)}ms`);
    }
});

// Service Worker registration for offline functionality (placeholder)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // In a real app, you'd register a service worker here
        console.log('Service Worker support detected - offline functionality could be enabled');
    });
}