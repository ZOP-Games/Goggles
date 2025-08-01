import {createRouter, createWebHistory} from "vue-router";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: 'home',
            component: () => import("../views/HomeView.vue")
        },
        {
            path: "/mora",
            name: "mora",
            component: () => import("../views/MoraView.vue")
        }
    ]
})

export default router