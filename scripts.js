
/*
 * JORNADA AVANTE
 * Cronômetro regressivo para 27/02/2027.
 *
 * O contador considera o início do dia 27/02/2027
 * no horário local do navegador (00h00).
 */

document.addEventListener("DOMContentLoaded", () => {
    const targetDate = new Date(2027, 1, 27, 0, 0, 0).getTime();

    const daysElement = document.getElementById("countdown-days");
    const hoursElement = document.getElementById("countdown-hours");
    const minutesElement = document.getElementById("countdown-minutes");
    const secondsElement = document.getElementById("countdown-seconds");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        console.warn("Jornada AVANTE: elementos do cronômetro não encontrados.");
        return;
    }

    const countdownFooter = document.querySelector(".countdown__footer");

    function updateCountdown() {
        const now = Date.now();
        const distance = targetDate - now;

        if (distance <= 0) {
            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";

            if (countdownFooter) {
                countdownFooter.textContent = "A Jornada começou!";
            }

            clearInterval(countdownInterval);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((distance / (1000 * 60)) % 60);
        const seconds = Math.floor((distance / 1000) % 60);

        daysElement.textContent = String(days).padStart(2, "0");
        hoursElement.textContent = String(hours).padStart(2, "0");
        minutesElement.textContent = String(minutes).padStart(2, "0");
        secondsElement.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
});


/* ==========================================================
   JORNADA AVANTE — CONTROLE DO POP-UP DE INSCRIÇÃO
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("avante-modal");

    if (!modal) return;

    const closeButton = modal.querySelector(".avante-modal__close");
    const overlay = modal.querySelector(".avante-modal__overlay");
    const form = document.getElementById("avante-form");
    const successMessage = document.getElementById("avante-success");

    // Botão da dobra de oferta
    // Seletor específico para não interferir nos outros botões.
    const offerButton = document.querySelector(".button--offer");

    function openModal() {
        modal.classList.add("is-active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        const firstInput = modal.querySelector("input");
        if (firstInput) firstInput.focus();
    }

    function closeModal() {
        modal.classList.remove("is-active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    if (offerButton) {
        offerButton.addEventListener("click", (event) => {
            event.preventDefault();
            openModal();
        });
    }

    closeButton.addEventListener("click", closeModal);
    overlay.addEventListener("click", closeModal);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("is-active")) {
            closeModal();
        }
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        successMessage.classList.add("is-visible");

        form.querySelector(".avante-modal__submit").textContent =
            "Cadastro demonstrativo concluído!";

        form.querySelector(".avante-modal__submit").disabled = true;
    });
});
