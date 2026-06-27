// ==========================================================================
// AgriConnect - Interactive Frontend JavaScript Logic
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // --- State Variables ---
    let currentLang = 'te'; // Default to Telugu-first as requested
    let voiceGuidanceActive = false;
    let currentRole = 'farmer';

    // --- DOM Elements ---
    const langToggleBtn = document.getElementById('lang-toggle-btn');
    const voiceHelperBtn = document.getElementById('voice-helper-btn');
    const voiceTipText = document.getElementById('voice-tip-text');
    
    // Tabs & Forms Toggles
    const roleTabs = document.querySelectorAll('.role-tab');
    const toggleLoginBtn = document.getElementById('toggle-login-btn');
    const toggleRegisterBtn = document.getElementById('toggle-register-btn');
    const authToggleBar = document.querySelector('.auth-toggle-bar');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    // Role Inputs
    const loginRoleInput = document.getElementById('login-role');
    const registerRoleInput = document.getElementById('register-role');
    const representativeFields = document.getElementById('representative-fields');
    const repNameInput = document.getElementById('rep-name');
    const repPhoneInput = document.getElementById('rep-phone');

    // Alert Notification Box
    const alertBox = document.getElementById('alert-box');
    const alertText = alertBox.querySelector('.alert-text');
    const closeAlertBtn = alertBox.querySelector('.close-alert-btn');

    // --- Translations Dictionary ---
    const translations = {
        en: {
            tagline: "Connecting Rural Hands & Lands",
            voice_helper_btn: "Voice Assistant: Off",
            voice_helper_btn_on: "Voice Assistant: On",
            welcome_title: "Empowering Rural India Together",
            welcome_desc: "Find farm labor, discover job opportunities, cattle, sheep trade, groundwater resources, and obtain customized crop advice all in one smart portal.",
            badge_labor: "Farm Jobs",
            badge_water: "Water Finder",
            badge_crops: "Crop Guide",
            badge_women: "Women Support",
            select_role_label: "Choose Your Profile",
            role_farmer: "Farmer",
            role_farmer_sub: "Post Jobs & Get Crops Info",
            role_worker: "Worker",
            role_worker_sub: "Find Agriculture Work",
            role_representative: "Women Helper",
            role_representative_sub: "Register on behalf of Women",
            role_cattle: "Livestock",
            role_cattle_sub: "Buy/Sell Cattle & Sheep",
            tab_login: "Sign In",
            tab_register: "Register",
            label_phone: "Mobile Number",
            label_password: "Password",
            label_fullname: "Full Name",
            btn_login_submit: "Sign In to Account",
            btn_register_submit: "Complete Registration",
            rep_mode_title: "Women Support mode active",
            rep_mode_desc: "This allows you to register and manage applications for a woman worker who does not have access to a smartphone.",
            label_rep_name: "Representative Name (Your Name)",
            label_rep_phone: "Representative Mobile",
            voice_welcome_tip: "Need assistance? Turn on the Voice Assistant to hear guidance.",
            voice_active_tip: "Voice guidance is ON. Hover or tap fields to hear instructions.",
            footer_rights: "All Rights Reserved. Designed for rural empowerment.",
            placeholder_phone: "Enter your 10 digit number",
            placeholder_password: "Enter password",
            placeholder_fullname: "Enter your full name",
            placeholder_new_password: "Create a secure password (min 4 chars)",
            placeholder_rep_name: "Enter representative name",
            placeholder_rep_phone: "Representative phone number",
            required_alert: "Please fill out all required fields.",
            success_heading: "Success",
            error_heading: "Error"
        },
        te: {
            tagline: "గ్రామీణ చేతులను మరియు భూములను కలుపుతోంది",
            voice_helper_btn: "ఆడియో సహాయం: ఆఫ్",
            voice_helper_btn_on: "ఆడియో సహాయం: ఆన్",
            welcome_title: "గ్రామీణ ప్రాంతాల సాధికారత మన లక్ష్యం",
            welcome_desc: "వ్యవసాయ కూలీలను కనుగొనండి, ఉపాధి అవకాశాలు, పశువుల/గొర్రెల వ్యాపారం, భూగర్భ జలాల గుర్తింపు, మరియు నాణ్యమైన పంటల సలహాలను ఒకే చోట పొందండి.",
            badge_labor: "వ్యవసాయ పనులు",
            badge_water: "నీటి గుర్తింపు",
            badge_crops: "పంటల సలహా",
            badge_women: "మహిళా సహాయం",
            select_role_label: "మీ ప్రొఫైల్ ఎంచుకోండి",
            role_farmer: "రైతు",
            role_farmer_sub: "పనులు పెట్టండి & పంటల సమాచారం పొందండి",
            role_worker: "కూలీ",
            role_worker_sub: "వ్యవసాయ పనులను కనుగొనండి",
            role_representative: "మహిళా ప్రతినిధి",
            role_representative_sub: "మహిళల తరపున నమోదు చేయండి",
            role_cattle: "పశువులు & జీవాలు",
            role_cattle_sub: "పశువులు, గొర్రెల కొనుగోలు/అమ్మకం",
            tab_login: "లాగిన్ అవ్వండి",
            tab_register: "నమోదు చేసుకోండి",
            label_phone: "మొబైల్ నెంబర్",
            label_password: "రహస్య పదం (పాస్‌వర్డ్)",
            label_fullname: "పూర్తి పేరు",
            btn_login_submit: "లాగిన్ అవ్వండి",
            btn_register_submit: "నమోదును పూర్తి చేయండి",
            rep_mode_title: "మహిళా ఉపాధి మద్దతు యాక్టివ్‌గా ఉంది",
            rep_mode_desc: "స్మార్ట్‌ఫోన్ లేని మహిళా కూలీల తరపున ఒక నమ్మకమైన కుటుంబ సభ్యుడు లేదా ప్రతినిధి ఈ మోడ్ ద్వారా నమోదు చేయవచ్చు.",
            label_rep_name: "ప్రతినిధి పేరు (మీ పేరు)",
            label_rep_phone: "ప్రతినిధి మొబైల్ నెంబర్",
            voice_welcome_tip: "సహాయం కావాలా? సహాయక మార్గదర్శకాలను వినడానికి ఆడియో సహాయాన్ని ఆన్ చేయండి.",
            voice_active_tip: "ఆడియో సహాయం ఆన్ లో ఉంది. సూచనలను వినడానికి బటన్లు లేదా ఫీల్డ్‌లపై మౌస్ ఉంచండి.",
            footer_rights: "అన్ని హక్కులు ప్రత్యేకించబడ్డాయి. గ్రామీణ ఉపాధి కోసం అభివృద్ధి చేయబడింది.",
            placeholder_phone: "మీ 10 అంకెల నెంబర్ నమోదు చేయండి",
            placeholder_password: "పాస్‌వర్డ్ టైప్ చేయండి",
            placeholder_fullname: "మీ పూర్తి పేరు టైప్ చేయండి",
            placeholder_new_password: "కొత్త పాస్‌వర్డ్ సృష్టించండి (కనీసం 4 అక్షరాలు)",
            placeholder_rep_name: "ప్రతినిధి పేరు నమోదు చేయండి",
            placeholder_rep_phone: "ప్రతినిధి మొబైల్ నెంబర్ టైప్ చేయండి",
            required_alert: "దయచేసి అన్ని వివరాలను పూరించండి.",
            success_heading: "విజయం",
            error_heading: "లోపం"
        }
    };

    // --- Voice Guidance Scripts (Speech prompts for hovering/focusing) ---
    const speechPrompts = {
        en: {
            "logo-area": "AgriConnect. Connecting Rural Hands and Lands.",
            "voice-helper-btn": "Toggle voice assistant. Currently off.",
            "voice-helper-btn-on": "Voice assistant is active. We will read explanations aloud as you focus on items.",
            "lang-toggle-btn": "Switch language to Telugu.",
            "welcome-section": "AgriConnect platform helps you find labor, request crop pesticide support, look up groundwater, and trade cattle or sheep.",
            "role-farmer": "Farmer Profile. Click to post jobs, manage workers, and view crop tips.",
            "role-worker": "Worker Profile. Click to search nearby agricultural jobs and submit applications.",
            "role-representative": "Women Helper Profile. Select this to register jobs on behalf of women workers using a helper contact.",
            "role-cattle_sheep_farmer": "Livestock Profile. Select to trade cattle, buy sheep, and view care guidelines.",
            "toggle-login-btn": "Switch tab to login to your existing account.",
            "toggle-register-btn": "Switch tab to register a new account.",
            "login-phone": "Please enter your ten digit mobile phone number.",
            "login-password": "Enter your login password.",
            "submit-login": "Click to sign in to your AgriConnect account.",
            "register-name": "Enter your complete legal name.",
            "register-phone": "Please enter your active ten digit mobile phone number.",
            "rep-name": "Representative name. Enter the name of the helper managing registrations.",
            "rep-phone": "Representative mobile. Enter the helper's contact phone number.",
            "register-password": "Create a password of at least four letters or numbers.",
            "submit-register": "Click to finalize registration.",
            "alert-box": "Notice bar."
        },
        te: {
            "logo-area": "అగ్రి కనెక్ట్. గ్రామీణ కూలీలను మరియు భూములను అనుసంధానించే వేదిక.",
            "voice-helper-btn": "ఆడియో సహాయాన్ని ఆన్ చేయండి. ప్రస్తుతం ఆఫ్‌లో ఉంది.",
            "voice-helper-btn-on": "ఆడియో సహాయం యాక్టివ్‌గా ఉంది. మీరు ఐటమ్స్‌పై మౌస్ ఉంచినప్పుడు వివరణలు చదివి వినిపిస్తాము.",
            "lang-toggle-btn": "భాషను ఇంగ్లీషులోకి మార్చండి.",
            "welcome-section": "అగ్రి కనెక్ట్ సహాయంతో పనులను వెతకవచ్చు, వ్యవసాయ ఉపాధి పొందవచ్చు, పశువుల వ్యాపారం మరియు ఉచిత పంట సలహాలు పొందవచ్చు.",
            "role-farmer": "రైతు ప్రొఫైల్. ఇక్కడ పనులు పోస్ట్ చేయవచ్చు మరియు పంటల సలహా పొందవచ్చు.",
            "role-worker": "కూలీ ప్రొఫైల్. వ్యవసాయ పనులను వెతుక్కోవడానికి మరియు దరఖాస్తు చేసుకోవడానికి క్లిక్ చేయండి.",
            "role-representative": "మహిళా సహాయ ప్రతినిధి ప్రొఫైల్. స్మార్ట్‌ఫోన్ లేని మహిళా కూలీల తరపున వివరాలు నమోదు చేయడానికి దీనిని ఎంచుకోండి.",
            "role-cattle_sheep_farmer": "పశువుల పెంపకందారుడి ప్రొఫైల్. పశువులు, గొర్రెల కొనుగోలు మరియు అమ్మకం కోసం ఎంచుకోండి.",
            "toggle-login-btn": "లాగిన్ అవ్వడానికి క్లిక్ చేయండి.",
            "toggle-register-btn": "కొత్త ఖాతాను సృష్టించడానికి క్లిక్ చేయండి.",
            "login-phone": "దయచేసి మీ పది అంకెల మొబైల్ నెంబర్‌ను టైప్ చేయండి.",
            "login-password": "మీ లాగిన్ పాస్‌వర్డ్ టైప్ చేయండి.",
            "submit-login": "మీ అకౌంట్ లోకి లాగిన్ అవ్వడానికి క్లిక్ చేయండి.",
            "register-name": "మీ పూర్తి పేరు నమోదు చేయండి.",
            "register-phone": "దయచేసి మీ పది అంకెల మొబైల్ నెంబరు నమోదు చేయండి.",
            "rep-name": "ప్రతినిధి పేరు. సహాయకారిగా నమోదు చేస్తున్న వారి పేరు రాయండి.",
            "rep-phone": "ప్రతినిధి మొబైల్ నెంబర్. సహాయం అందిస్తున్న వారి మొబైల్ నెంబర్ టైప్ చేయండి.",
            "register-password": "కనీసం నాలుగు అంకెలు లేదా అక్షరాలతో ఒక కొత్త పాస్‌వర్డ్ సృష్టించండి.",
            "submit-register": "మీ నమోదును పూర్తి చేయడానికి క్లిక్ చేయండి.",
            "alert-box": "సమాచార నోటీసు బోర్డు."
        }
    };

    // --- Audio Synthesis Helper (SpeechSynthesis API) ---
    function speakText(text) {
        if (!voiceGuidanceActive) return;
        
        // Cancel any current speech before speaking next
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Set speech voice and settings
        // Telugu is te-IN, English is en-US or en-IN
        if (currentLang === 'te') {
            utterance.lang = 'te-IN';
        } else {
            utterance.lang = 'en-IN';
        }
        
        // Find matching system voice if possible
        const voices = window.speechSynthesis.getVoices();
        const matchedVoice = voices.find(voice => voice.lang.includes(utterance.lang));
        if (matchedVoice) {
            utterance.voice = matchedVoice;
        }

        utterance.rate = 0.85; // Speak slightly slower for clarity in rural setups
        utterance.pitch = 1.0;
        
        window.speechSynthesis.speak(utterance);
    }

    // Load voices inside Chrome/Safari as it loading async
    window.speechSynthesis.onvoiceschanged = () => {
        // Just pre-loading
    };

    // Add speaking event listeners to focusable elements
    function attachVoiceGuidanceEvents() {
        const SpeechElements = [
            { selector: '.logo-area', key: 'logo-area' },
            { selector: '#voice-helper-btn', key: 'voice-helper-btn' },
            { selector: '#lang-toggle-btn', key: 'lang-toggle-btn' },
            { selector: '.welcome-section', key: 'welcome-section' },
            { selector: '[data-role="farmer"]', key: 'role-farmer' },
            { selector: '[data-role="worker"]', key: 'role-worker' },
            { selector: '[data-role="representative"]', key: 'role-representative' },
            { selector: '[data-role="cattle_sheep_farmer"]', key: 'role-cattle_sheep_farmer' },
            { selector: '#toggle-login-btn', key: 'toggle-login-btn' },
            { selector: '#toggle-register-btn', key: 'toggle-register-btn' },
            { selector: '#login-phone', key: 'login-phone' },
            { selector: '#login-password', key: 'login-password' },
            { selector: '#login-form .submit-btn', key: 'submit-login' },
            { selector: '#register-name', key: 'register-name' },
            { selector: '#register-phone', key: 'register-phone' },
            { selector: '#rep-name', key: 'rep-name' },
            { selector: '#rep-phone', key: 'rep-phone' },
            { selector: '#register-password', key: 'register-password' },
            { selector: '#register-form .submit-btn', key: 'submit-register' },
            { selector: '#alert-box', key: 'alert-box' }
        ];

        SpeechElements.forEach(item => {
            const el = document.querySelector(item.selector);
            if (el) {
                // Focus & Hover events
                const playTrigger = () => {
                    if (voiceGuidanceActive) {
                        // Dynamic key modification for voice helper button states
                        let activeKey = item.key;
                        if (activeKey === 'voice-helper-btn' && voiceGuidanceActive) {
                            activeKey = 'voice-helper-btn-on';
                        }
                        const text = speechPrompts[currentLang][activeKey];
                        if (text) speakText(text);
                    }
                };

                el.addEventListener('mouseenter', playTrigger);
                el.addEventListener('focus', playTrigger);
            }
        });
    }

    // --- Translation Handler ---
    function updateLanguage(lang) {
        currentLang = lang;
        document.body.setAttribute('lang', lang);
        
        // 1. Text elements translations
        document.querySelectorAll('[data-translate]').forEach(el => {
            const translationKey = el.getAttribute('data-translate');
            if (translations[lang][translationKey]) {
                el.textContent = translations[lang][translationKey];
            }
        });

        // 2. Input Placeholders translations
        const phoneInputs = [document.getElementById('login-phone'), document.getElementById('register-phone')];
        phoneInputs.forEach(input => {
            if (input) input.placeholder = translations[lang].placeholder_phone;
        });

        const passInput = document.getElementById('login-password');
        if (passInput) passInput.placeholder = translations[lang].placeholder_password;

        const nameInput = document.getElementById('register-name');
        if (nameInput) nameInput.placeholder = translations[lang].placeholder_fullname;

        const regPassInput = document.getElementById('register-password');
        if (regPassInput) regPassInput.placeholder = translations[lang].placeholder_new_password;

        if (repNameInput) repNameInput.placeholder = translations[lang].placeholder_rep_name;
        if (repPhoneInput) repPhoneInput.placeholder = translations[lang].placeholder_rep_phone;

        // Update active buttons content
        if (voiceGuidanceActive) {
            voiceHelperBtn.querySelector('.btn-text').textContent = translations[lang].voice_helper_btn_on;
            voiceTipText.textContent = translations[lang].voice_active_tip;
        } else {
            voiceHelperBtn.querySelector('.btn-text').textContent = translations[lang].voice_helper_btn;
            voiceTipText.textContent = translations[lang].voice_welcome_tip;
        }

        // Toggle button labels on language controls
        langToggleBtn.querySelector('.btn-text').textContent = (lang === 'te') ? 'English' : 'తెలుగు';
    }

    // --- Interactive Control Listeners ---

    // Toggle Language Click
    langToggleBtn.addEventListener('click', () => {
        const nextLang = (currentLang === 'te') ? 'en' : 'te';
        updateLanguage(nextLang);
        speakText(nextLang === 'te' ? "భాష తెలుగులోకి మార్చబడింది" : "Language switched to English");
    });

    // Toggle Voice Assistant Click
    voiceHelperBtn.addEventListener('click', () => {
        voiceGuidanceActive = !voiceGuidanceActive;
        
        if (voiceGuidanceActive) {
            voiceHelperBtn.classList.add('active');
            voiceHelperBtn.querySelector('i').setAttribute('data-lucide', 'volume-2');
            voiceHelperBtn.querySelector('.btn-text').textContent = translations[currentLang].voice_helper_btn_on;
            voiceTipText.textContent = translations[currentLang].voice_active_tip;
            
            // Speak confirmation
            speakText(speechPrompts[currentLang]['voice-helper-btn-on']);
        } else {
            voiceHelperBtn.classList.remove('active');
            voiceHelperBtn.querySelector('i').setAttribute('data-lucide', 'volume-x');
            voiceHelperBtn.querySelector('.btn-text').textContent = translations[currentLang].voice_helper_btn;
            voiceTipText.textContent = translations[currentLang].voice_welcome_tip;
            
            // Speak cancellation
            window.speechSynthesis.cancel();
        }
        lucide.createIcons(); // redraw icon
    });

    // Role Tab Click
    roleTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active status on all tabs
            roleTabs.forEach(t => t.classList.remove('active'));
            
            // Activate selected
            tab.classList.add('active');
            currentRole = tab.getAttribute('data-role');
            
            // Sync with hidden inputs
            loginRoleInput.value = currentRole;
            registerRoleInput.value = currentRole;
            
            // Update Card visual accent style based on role
            const glassCard = document.querySelector('.glass-card');
            glassCard.style.borderColor = `var(--primary-light)`;
            
            // Handle specific settings for Women Representative Mode
            if (currentRole === 'representative') {
                representativeFields.classList.remove('hidden');
                repNameInput.setAttribute('required', 'true');
                repPhoneInput.setAttribute('required', 'true');
                glassCard.style.borderColor = `var(--accent-color)`;
            } else {
                representativeFields.classList.add('hidden');
                repNameInput.removeAttribute('required');
                repPhoneInput.removeAttribute('required');
            }

            // Speak selected role notification
            const roleNameEn = currentRole.replace('_', ' ');
            const alertTextText = currentLang === 'te' 
                ? `${translations['te'][`role_${currentRole}` || `role_farmer`]} ప్రొఫైల్ ఎంచుకోబడింది.` 
                : `${translations['en'][`role_${currentRole}` || `role_farmer`]} profile selected.`;
            
            speakText(alertTextText);
        });
    });

    // Login/Register Mode Toggle
    toggleLoginBtn.addEventListener('click', () => {
        toggleLoginBtn.classList.add('active');
        toggleRegisterBtn.classList.remove('active');
        authToggleBar.classList.remove('register-active');
        
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
        
        hideAlert();
        speakText(currentLang === 'te' ? "లాగిన్ ఫారం చూపించబడుతోంది." : "Login form visible.");
    });

    toggleRegisterBtn.addEventListener('click', () => {
        toggleRegisterBtn.classList.add('active');
        toggleLoginBtn.classList.remove('active');
        authToggleBar.classList.add('register-active');
        
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
        
        hideAlert();
        speakText(currentLang === 'te' ? "రిజిస్ట్రేషన్ ఫారం చూపించబడుతోంది." : "Registration form visible.");
    });


    // --- Alert Box Helpers ---
    function showAlert(message, type = 'success') {
        alertBox.className = `alert-message ${type}`;
        alertText.textContent = message;
        
        // Re-read via Lucide
        lucide.createIcons();
        
        // Speak out the alert if voice assistant is active
        speakText(message);
        
        // Auto scroll to card top if needed
        alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function hideAlert() {
        alertBox.className = 'alert-message hidden';
        alertText.textContent = '';
    }

    closeAlertBtn.addEventListener('click', hideAlert);


    // --- Form Submission Handlers via Fetch ---

    // 1. Submit Login Form
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideAlert();
        
        const phone = document.getElementById('login-phone').value;
        const password = document.getElementById('login-password').value;
        
        const payload = {
            role: currentRole,
            phone: phone,
            password: password
        };
        
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            const result = await response.get_json ? await response.get_json() : await response.json();
            
            if (response.ok && result.success) {
                const welcomeMsg = result.message[currentLang];
                showAlert(welcomeMsg, 'success');
                // Clean input fields
                loginForm.reset();
            } else {
                const errMsg = result.message ? result.message[currentLang] : (currentLang === 'te' ? "లాగిన్ విఫలమైంది." : "Login failed.");
                showAlert(errMsg, 'error');
            }
        } catch (error) {
            console.error('Fetch Error:', error);
            showAlert(currentLang === 'te' ? "సర్వర్ కనెక్షన్ లోపం." : "Server connection error.", 'error');
        }
    });

    // 2. Submit Register Form
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideAlert();
        
        const name = document.getElementById('register-name').value;
        const phone = document.getElementById('register-phone').value;
        const password = document.getElementById('register-password').value;
        
        const payload = {
            role: currentRole,
            name: name,
            phone: phone,
            password: password
        };

        // If in representative mode, attach rep fields
        if (currentRole === 'representative') {
            payload.representativeName = repNameInput.value;
            payload.representativePhone = repPhoneInput.value;
        }

        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            const result = await response.json();
            
            if (response.ok && result.success) {
                const successMsg = result.message[currentLang];
                showAlert(successMsg, 'success');
                // Switch back to Login Form
                setTimeout(() => {
                    toggleLoginBtn.click();
                    registerForm.reset();
                }, 2000);
            } else {
                const errMsg = result.message ? result.message[currentLang] : (currentLang === 'te' ? "నమోదు విఫలమైంది." : "Registration failed.");
                showAlert(errMsg, 'error');
            }
        } catch (error) {
            console.error('Fetch Error:', error);
            showAlert(currentLang === 'te' ? "సర్వర్ కనెక్షన్ లోపం." : "Server connection error.", 'error');
        }
    });


    // --- Setup Initialization ---
    updateLanguage(currentLang);
    attachVoiceGuidanceEvents();
});
