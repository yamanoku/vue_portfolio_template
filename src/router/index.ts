import { createRouter, createWebHistory, type RouterHistory } from "vue-router";
import { createNavigationHistory } from "vue-router/experimental";
import Main from "@/components/pages/Main.vue";
import Detail from "@/components/pages/Detail.vue";
import Profile from "@/components/pages/Profile.vue";
import NotFound from "@/components/pages/404.vue";

const routes = [
  {
    path: "/",
    redirect: "/home",
  },
  {
    path: "/home",
    name: "Main",
    component: Main,
  },
  {
    path: "/work/:number/detail",
    name: "Works",
    component: Detail,
  },
  {
    path: "/profile",
    name: "Profile",
    component: Profile,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: NotFound,
  },
];

// Experimental (vue-router 5.7). Hash bases are unsupported, so browsers
// without Navigation API fall back to the History API. Router state is stored
// on navigation.currentEntry; window.history.state stays null.
const history = (
  "navigation" in window ? createNavigationHistory() : createWebHistory()
) as RouterHistory;

const router = createRouter({
  history,
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return new Promise((resolve) => {
        if (to.matched.some((m) => m.meta.scrollToTop)) {
          setTimeout(() => {
            resolve({ top: 0, left: 0 });
          }, 750);
        }
      });
    }
  },
});

export default router;
