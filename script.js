document.addEventListener('DOMContentLoaded', () => {
    // Inicialização dos ícones do Lucide
    lucide.createIcons();

    // Contadores Animados (Seção de Estatísticas)
    const counters = document.querySelectorAll('.counter');
    const animationSpeed = 200; // Quanto menor, mais rápido

    const startCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / animationSpeed;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(() => startCounter(counter), 1);
        } else {
            counter.innerText = target.toLocaleString('pt-BR');
        }
    };

    // Intersection Observer para disparar contadores apenas quando visíveis na tela
    const observerOptions = {
        root: null,
        threshold: 0.3
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetCounters = entry.target.querySelectorAll('.counter');
                targetCounters.forEach(counter => startCounter(counter));
                observer.unobserve(entry.target); // Executa animação apenas uma vez
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.bg-agro-green');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // Validação básica e Envio do Formulário de Demonstração
    const form = document.getElementById('demo-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulação de envio com feedback visual
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        
        submitBtn.disabled = true;
        submitBtn.innerText = "Processando agendamento...";
        submitBtn.classList.remove('bg-agro-green');
        submitBtn.classList.add('bg-slate-700');

        setTimeout(() => {
            alert('Demonstração agendada com sucesso! Nossa equipe entrará em contato via WhatsApp nas próximas 2 horas.');
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerText = originalText;
            submitBtn.classList.remove('bg-slate-700');
            submitBtn.classList.add('bg-agro-green');
        }, 1500);
    });
});