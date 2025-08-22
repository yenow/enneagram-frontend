import {defineStore} from "pinia";

export const useNav = defineStore('nav', {
    state: (): {
        isOpen: boolean,
    } => ({
        isOpen: false,
    }),
    getters: {
        getUser: (state) => state.isOpen,
    },
    actions: {
        toggleMenu() {
            this.isOpen = !this.isOpen;
        }
    },
});