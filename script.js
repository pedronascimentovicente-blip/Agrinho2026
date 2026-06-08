document.addEventListener('DOMContentLoaded', () => {
    // --- ESTADO GLOBAL DA APLICAÇÃO ---
    const appState = {
        area: 0,
        carbon: 0,
        production: 0
    };

    // --- BANCO DE DADOS LOCAL (NOTÍCIAS E QUIZ) ---
    const newsData = [
        { title: "Uso de bioinsumos cresce 40% na região Sul", category: "Sustentabilidade", desc: "Produtores reduzem dependência de fertilizantes sintéticos com novas alternativas biológicas." },
        { title: "Preço da soja apresenta estabilidade na Bolsa", category: "Mercado", desc: "Análise semanal aponta manutenção dos preços devido ao equilíbrio entre oferta e demanda global." },
        { title: "Região Serrana do PR emite alerta de geada isolada", category: "Clima", desc: "Frente fria avança e exige atenção redobrada dos produtores de culturas de inverno." },
        { title: "Manejo sustentável eleva produtividade do milho", category: "Tecnologia", desc: "Estudo demonstra que a conservação do solo pode aumentar o rendimento em até 15%." }
    ];

    const quizQuestions = [
        {
            q: "Qual é a sua principal prioridade no manejo do solo?",
            options: [${item.category}${item.title}${item.desc}`;nodes.newsGrid.appendChild(article);});}if (nodes.searchDesktop) {nodes.searchDesktop.addEventListener('input', (e) => renderNews(e.target.value));}if (nodes.searchMobile) {nodes.searchMobile.addEventListener('input', (e) => renderNews(e.target.value));}// --- QUIZ INTERATIVO (MÁQUINA DE ESTADOS) ---let currentQuestionIndex = 0;const scores = { Tradicional: 0, Sustentável: 0, Tecnológico: 0 };function renderQuiz() {if (!nodes.quizContainer) return;nodes.quizContainer.innerHTML = "";if (currentQuestionIndex < quizQuestions.length) {const questionData = quizQuestions(currentQuestionIndex);const qTitle = document.createElement('h3');qTitle.className = "card-title";qTitle.style.marginBottom = "1rem";qTitle.textContent = Pergunta ${currentQuestionIndex + 1}: ${questionData.q};const optionsWrapper = document.createElement('div');optionsWrapper.style.display = "flex";optionsWrapper.style.flexDirection = "column";optionsWrapper.style.gap = "0.75rem";questionData.options.forEach(opt => {const btn = document.createElement('button');btn.className = "btn btn-outline btn-full";btn.style.textAlign = "left";btn.style.fontWeight = "500";btn.textContent = opt.text;btn.addEventListener('click', () => {scores(opt.type)++;currentQuestionIndex++;renderQuiz();});optionsWrapper.appendChild(btn);});nodes.quizContainer.appendChild(qTitle);nodes.quizContainer.appendChild(optionsWrapper);} else {// Processamento do Perfil Resultantelet profile = "Tradicional";let maxScore = scores.Tradicional;if (scores.Sustentável > maxScore) {profile = "Sustentável (Amigo do Meio Ambiente)";maxScore = scores.Sustentável;}if (scores.Tecnológico > maxScore) {profile = "Tecnológico (Conectado ao Futuro)";}nodes.quizContainer.innerHTML = <div style="text-align: center; padding: 1rem 0;"> <h3 class="card-title" style="color: var(--primary); font-size: 1.5rem; margin-bottom: 0.5rem;">Seu Perfil Concluído!</h3> <p class="card-desc" style="font-size: 1.15rem; font-weight: 700; color: var(--text-main); margin-bottom: 1rem;"> Você é um Produtor Rural ${profile}. </p> <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 1.5rem;"> O gerenciamento inteligente dos seus recursos equilibra rentabilidade econômica e conservação da natureza. </p> <button id="btn-reset-quiz" class="btn btn-primary">Refazer Quiz</button> </div>;document.getElementById('btn-reset-quiz').addEventListener('click', () => {currentQuestionIndex = 0;scores.Tradicional = 0;scores.Sustentável = 0;scores.Tecnológico = 0;renderQuiz();});}}// --- INICIALIZAÇÃO INLINE ---renderNews();renderQuiz();});
                { text: "Maximizar a produção a curto prazo com fertilizantes químicos.", type: "Tradicional" },
                { text: "Utilizar plantio direto e rotação de culturas para preservar nutrientes.", type: "Sustentável" },
                { text: "Monitorar dados de sensores para aplicar insumos com taxa variável.", type: "Tecnológico" }
            ]
        },
        {
            q: "Como você gerencia os resíduos vegetais (palhada) da sua colheita?",
            options: [${item.category}${item.title}${item.desc}`;nodes.newsGrid.appendChild(article);});}if (nodes.searchDesktop) {nodes.searchDesktop.addEventListener('input', (e) => renderNews(e.target.value));}if (nodes.searchMobile) {nodes.searchMobile.addEventListener('input', (e) => renderNews(e.target.value));}// --- QUIZ INTERATIVO (MÁQUINA DE ESTADOS) ---let currentQuestionIndex = 0;const scores = { Tradicional: 0, Sustentável: 0, Tecnológico: 0 };function renderQuiz() {if (!nodes.quizContainer) return;nodes.quizContainer.innerHTML = "";if (currentQuestionIndex < quizQuestions.length) {const questionData = quizQuestions(currentQuestionIndex);const qTitle = document.createElement('h3');qTitle.className = "card-title";qTitle.style.marginBottom = "1rem";qTitle.textContent = Pergunta ${currentQuestionIndex + 1}: ${questionData.q};const optionsWrapper = document.createElement('div');optionsWrapper.style.display = "flex";optionsWrapper.style.flexDirection = "column";optionsWrapper.style.gap = "0.75rem";questionData.options.forEach(opt => {const btn = document.createElement('button');btn.className = "btn btn-outline btn-full";btn.style.textAlign = "left";btn.style.fontWeight = "500";btn.textContent = opt.text;btn.addEventListener('click', () => {scores(opt.type)++;currentQuestionIndex++;renderQuiz();});optionsWrapper.appendChild(btn);});nodes.quizContainer.appendChild(qTitle);nodes.quizContainer.appendChild(optionsWrapper);} else {// Processamento do Perfil Resultantelet profile = "Tradicional";let maxScore = scores.Tradicional;if (scores.Sustentável > maxScore) {profile = "Sustentável (Amigo do Meio Ambiente)";maxScore = scores.Sustentável;}if (scores.Tecnológico > maxScore) {profile = "Tecnológico (Conectado ao Futuro)";}nodes.quizContainer.innerHTML = <div style="text-align: center; padding: 1rem 0;"> <h3 class="card-title" style="color: var(--primary); font-size: 1.5rem; margin-bottom: 0.5rem;">Seu Perfil Concluído!</h3> <p class="card-desc" style="font-size: 1.15rem; font-weight: 700; color: var(--text-main); margin-bottom: 1rem;"> Você é um Produtor Rural ${profile}. </p> <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 1.5rem;"> O gerenciamento inteligente dos seus recursos equilibra rentabilidade econômica e conservação da natureza. </p> <button id="btn-reset-quiz" class="btn btn-primary">Refazer Quiz</button> </div>;document.getElementById('btn-reset-quiz').addEventListener('click', () => {currentQuestionIndex = 0;scores.Tradicional = 0;scores.Sustentável = 0;scores.Tecnológico = 0;renderQuiz();});}}// --- INICIALIZAÇÃO INLINE ---renderNews();renderQuiz();});
                { text: "Realizo a queima ou incorporação rápida para limpar a área.", type: "Tradicional" },
                { text: "Mantenho a cobertura morta sobre o solo para reter umidade e carbono.", type: "Sustentável" },
                { text: "Mapeio a biomassa via satélite para planejar a próxima safra.", type: "Tecnológico" }
            ]
        },
        {
            q: "Qual ferramenta você mais utiliza para tomar decisões na fazenda?",
            options: [
                { text: "Apenas o histórico de chuvas e a experiência de anos anteriores.", type: "Tradicional" },
                { text: "Calendários ecológicos e consultoria técnica focada em manejo orgânico.", type: "Sustentável" },
                { text: "Aplicativos de previsão climática, dashboards e softwares de gestão.", type: "Tecnológico" }
            ]
        }
    ];

    // Médias regionais de produtividade em toneladas por hectare (Sul/Sudeste)
    const cropYields = {
        "Soja": 3.5, "Milho": 6.0, "Trigo": 3.0, "Feijão": 1.8, "Arroz": 7.5,
        "Cana-de-açúcar": 75.0, "Café": 1.5, "Mandioca": 22.0, "Maçã": 40.0
    };

    // --- SELETORES DO DOM ---
    const nodes = {
        statArea: document.getElementById('stat-area'),
        statCarbon: document.getElementById('stat-carbon'),
        statProd: document.getElementById('stat-prod'),
        // Carbono
        carbonArea: document.getElementById('carbon-area'),
        carbonFert: document.getElementById('carbon-fert'),
        carbonDiesel: document.getElementById('carbon-diesel'),
        btnCarbon: document.getElementById('btn-carbon'),
        carbonResultArea: document.getElementById('carbon-result-area'),
        // Produção
        cropSelect: document.getElementById('crop-select'),
        prodArea: document.getElementById('prod-area'),
        btnProd: document.getElementById('btn-prod'),
        prodResultArea: document.getElementById('prod-result-area'),
        // Notícias
        newsGrid: document.getElementById('news-grid'),
        noNewsMsg: document.getElementById('no-news-msg'),
        searchDesktop: document.getElementById('search-input'),
        searchMobile: document.getElementById('search-input-mobile'),
        // Menu
        menuToggle: document.getElementById('menu-toggle'),
        mobileMenu: document.getElementById('mobile-menu'),
        // Quiz
        quizContainer: document.getElementById('quiz-container')
    };

    // --- AUXILIARES DE ATUALIZAÇÃO DO PAINEL ---
    function updateDashboardStats() {
        nodes.statArea.textContent = appState.area > 0 ? appState.area.toLocaleString('pt-BR') : '--';
        nodes.statCarbon.textContent = appState.carbon > 0 ? appState.carbon.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) : '--';
        nodes.statProd.textContent = appState.production > 0 ? appState.production.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) : '--';
    }

    // --- MENU RESPONSIVO ---${item.category}${item.title}${item.desc}`;nodes.newsGrid.appendChild(article);});}if (nodes.searchDesktop) {nodes.searchDesktop.addEventListener('input', (e) => renderNews(e.target.value));}if (nodes.searchMobile) {nodes.searchMobile.addEventListener('input', (e) => renderNews(e.target.value));}// --- QUIZ INTERATIVO (MÁQUINA DE ESTADOS) ---let currentQuestionIndex = 0;const scores = { Tradicional: 0, Sustentável: 0, Tecnológico: 0 };function renderQuiz() {if (!nodes.quizContainer) return;nodes.quizContainer.innerHTML = "";if (currentQuestionIndex < quizQuestions.length) {const questionData = quizQuestions(currentQuestionIndex);const qTitle = document.createElement('h3');qTitle.className = "card-title";qTitle.style.marginBottom = "1rem";qTitle.textContent = Pergunta ${currentQuestionIndex + 1}: ${questionData.q};const optionsWrapper = document.createElement('div');optionsWrapper.style.display = "flex";optionsWrapper.style.flexDirection = "column";optionsWrapper.style.gap = "0.75rem";questionData.options.forEach(opt => {const btn = document.createElement('button');btn.className = "btn btn-outline btn-full";btn.style.textAlign = "left";btn.style.fontWeight = "500";btn.textContent = opt.text;btn.addEventListener('click', () => {scores(opt.type)++;currentQuestionIndex++;renderQuiz();});optionsWrapper.appendChild(btn);});nodes.quizContainer.appendChild(qTitle);nodes.quizContainer.appendChild(optionsWrapper);} else {// Processamento do Perfil Resultantelet profile = "Tradicional";let maxScore = scores.Tradicional;if (scores.Sustentável > maxScore) {profile = "Sustentável (Amigo do Meio Ambiente)";maxScore = scores.Sustentável;}if (scores.Tecnológico > maxScore) {profile = "Tecnológico (Conectado ao Futuro)";}nodes.quizContainer.innerHTML = <div style="text-align: center; padding: 1rem 0;"> <h3 class="card-title" style="color: var(--primary); font-size: 1.5rem; margin-bottom: 0.5rem;">Seu Perfil Concluído!</h3> <p class="card-desc" style="font-size: 1.15rem; font-weight: 700; color: var(--text-main); margin-bottom: 1rem;"> Você é um Produtor Rural ${profile}. </p> <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 1.5rem;"> O gerenciamento inteligente dos seus recursos equilibra rentabilidade econômica e conservação da natureza. </p> <button id="btn-reset-quiz" class="btn btn-primary">Refazer Quiz</button> </div>;document.getElementById('btn-reset-quiz').addEventListener('click', () => {currentQuestionIndex = 0;scores.Tradicional = 0;scores.Sustentável = 0;scores.Tecnológico = 0;renderQuiz();});}}// --- INICIALIZAÇÃO INLINE ---renderNews();renderQuiz();});
    if (nodes.menuToggle && nodes.mobileMenu) {
        nodes.menuToggle.addEventListener('click', () => {
            const isExpanded = nodes.menuToggle.getAttribute('aria-expanded') === 'true';
            nodes.menuToggle.setAttribute('aria-expanded', !isExpanded);
            nodes.menuToggle.classList.toggle('active');
            nodes.mobileMenu.classList.toggle('active');
            nodes.mobileMenu.setAttribute('aria-hidden', isExpanded);
        });

        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                nodes.menuToggle.setAttribute('aria-expanded', 'false');
                nodes.menuToggle.classList.remove('active');
                nodes.mobileMenu.classList.remove('active');
                nodes.mobileMenu.setAttribute('aria-hidden', 'true');
            });
        });
    }

    // --- CALCULADORA DE CARBONO ---
    if (nodes.btnCarbon) {
        nodes.btnCarbon.addEventListener('click', () => {
            const area = parseFloat(nodes.carbonArea.value) || 0;
            const fert = parseFloat(nodes.carbonFert.value) || 0;
            const diesel = parseFloat(nodes.carbonDiesel.value) || 0;

            if (area <= 0) {
                alert("Por favor, insira uma área válida maior que zero.");
                return;
            }

            // Fatores de emissão hipotéticos baseados no tema Agrinho
            // Fertilização química e queima de combustível fóssil somam emissões
            const emissionFert = fert * 0.005; 
            const emissionDiesel = diesel * 0.0026;
            // Práticas básicas mitigam uma parcela fixa por hectare
            const mitigationBase = area * 0.2; 

            const finalCarbon = (emissionFert + emissionDiesel) - mitigationBase;

            appState.area = area;
            appState.carbon = Math.max(0, finalCarbon); 
            updateDashboardStats();

            nodes.carbonResultArea.className = "card result-card reveal animation-fade";
            nodes.carbonResultArea.innerHTML = `
                <div class="card-body">
                    <h4 style="color:var(--text-primary); font-weight:700; margin-bottom:0.5rem;">Resultado do Balanço</h4>
                    <p style="font-size:2rem; font-weight:800; color:${finalCarbon <= 0 ? 'var(--primary)' : '#e11d48'}">
                        ${finalCarbon.toFixed(2)} <span style="font-size:1rem; font-weight:500;">tCO₂eq</span>
                    </p>
                    <p style="font-size:0.875rem; color:var(--text-muted); margin-top:0.5rem;">
                        ${finalCarbon <= 0 ? 'Parabéns! Sua propriedade atua como um sumidouro de carbono ativo.' : 'Alerta: Suas emissões operacionais superam a capacidade de retenção atual.'}
                    </p>
                </div>
            `;
        });
    }

    // --- PREDITOR DE PRODUÇÃO ---
    if (nodes.btnProd) {
        nodes.btnProd.addEventListener('click', () => {
            const crop = nodes.cropSelect.value;
            const area = parseFloat(nodes.prodArea.value) || 0;

            if (!crop || area <= 0) {
                alert("Selecione uma cultura e defina uma área maior que zero.");
                return;
            }

            const yieldPerHa = cropYields[crop] || 0;
            const estimatedTotal = area * yieldPerHa;
 class="card-body">
                    <h4 style="color:var(--text-primary); font-weight:700; margin-bottom:0.5rem;">Resultado do Balanço</h4>
                    <p style="font-size:2rem; font-weight:800; color:${finalCarbon <= 0 ? 'var(--primary)' : '#e11d48'}">
                    
            appState.production = estimatedTotal;
            if(appState.area === 0) appState.area = area; 
            updateDashboardStats();

            nodes.prodResultArea.className = "result-card-display reveal animation-fade";
            nodes.prodResultArea.innerHTML = `
                <h4 style="font-weight:700; color:var(--text-main); margin-bottom:0.25rem;">Safra Estimada de ${crop}</h4>
                <p style="font-size:1.75rem; font-weight:800; color:var(--accent); line-height:1;">
                    ${estimatedTotal.toLocaleString('pt-BR', {maximumFractionDigits: 1})} <span style="font-size:1rem; font-weight:500; color:var(--text-muted)">toneladas</span>
                </p>
                <p style="font-size:0.75rem; color:var(--text-muted); margin-top:0.5rem;">
                    Estimativa calculada com produtividade média de ${yieldPerHa} t/ha para o Sul brasileiro.
                </p>
            `;
        });
    }

    // --- GERENCIADOR DE NOTÍCIAS (RADAR DO AGRO) ---
    function renderNews(filterText = "") {
        if (!nodes.newsGrid) return;
        nodes.newsGrid.innerHTML = "";
        
        const filtered = newsData.filter(item => 
            item.title.toLowerCase().includes(filterText.toLowerCase()) ||
            item.desc.toLowerCase().includes(filterText.toLowerCase()) ||
            item.category.toLowerCase().includes(filterText.toLowerCase())
        );

        if (filtered.length === 0) {
            nodes.noNewsMsg.classList.remove('hidden');
            nodes.noNewsMsg.textContent = `Nenhuma notícia encontrada para "${filterText}".`;
            return;
        }

        nodes.noNewsMsg.classList.add('hidden');
        filtered.forEach(item => {
            const article = document.createElement('article');
            article.className = 'card news-card reveal';
            article.setAttribute('role', 'listitem');
            article.innerHTML = `
${item.category}${item.title}${item.desc}`;nodes.newsGrid.appendChild(article);});}if (nodes.searchDesktop) {nodes.searchDesktop.addEventListener('input', (e) => renderNews(e.target.value));}if (nodes.searchMobile) {nodes.searchMobile.addEventListener('input', (e) => renderNews(e.target.value));}// --- QUIZ INTERATIVO (MÁQUINA DE ESTADOS) ---let currentQuestionIndex = 0;const scores = { Tradicional: 0, Sustentável: 0, Tecnológico: 0 };function renderQuiz() {if (!nodes.quizContainer) return;nodes.quizContainer.innerHTML = "";if (currentQuestionIndex < quizQuestions.length) {const questionData = quizQuestions(currentQuestionIndex);const qTitle = document.createElement('h3');qTitle.className = "card-title";qTitle.style.marginBottom = "1rem";qTitle.textContent = Pergunta ${currentQuestionIndex + 1}: ${questionData.q};const optionsWrapper = document.createElement('div');optionsWrapper.style.display = "flex";optionsWrapper.style.flexDirection = "column";optionsWrapper.style.gap = "0.75rem";questionData.options.forEach(opt => {const btn = document.createElement('button');btn.className = "btn btn-outline btn-full";btn.style.textAlign = "left";btn.style.fontWeight = "500";btn.textContent = opt.text;btn.addEventListener('click', () => {scores(opt.type)++;currentQuestionIndex++;renderQuiz();});optionsWrapper.appendChild(btn);});nodes.quizContainer.appendChild(qTitle);nodes.quizContainer.appendChild(optionsWrapper);} else {// Processamento do Perfil Resultantelet profile = "Tradicional";let maxScore = scores.Tradicional;if (scores.Sustentável > maxScore) {profile = "Sustentável (Amigo do Meio Ambiente)";maxScore = scores.Sustentável;}if (scores.Tecnológico > maxScore) {profile = "Tecnológico (Conectado ao Futuro)";}nodes.quizContainer.innerHTML = <div style="text-align: center; padding: 1rem 0;"> <h3 class="card-title" style="color: var(--primary); font-size: 1.5rem; margin-bottom: 0.5rem;">Seu Perfil Concluído!</h3> <p class="card-desc" style="font-size: 1.15rem; font-weight: 700; color: var(--text-main); margin-bottom: 1rem;"> Você é um Produtor Rural ${profile}. </p> <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 1.5rem;"> O gerenciamento inteligente dos seus recursos equilibra rentabilidade econômica e conservação da natureza. </p> <button id="btn-reset-quiz" class="btn btn-primary">Refazer Quiz</button> </div>;document.getElementById('btn-reset-quiz').addEventListener('click', () => {currentQuestionIndex = 0;scores.Tradicional = 0;scores.Sustentável = 0;scores.Tecnológico = 0;renderQuiz();});}}// --- INICIALIZAÇÃO INLINE ---renderNews();renderQuiz();});