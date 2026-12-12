window.DIALOGUE_EVENTS = {
    flag: (event) => {
        flag = event.id;
    },

    diaToggle: (event) => {
        const log = activeDialog;
        log.classList.toggle("hidden");
    }
}