import { router } from "./router.js";

window.navigate = function (path) {
    history.pushState({}, "", path);

    router(path);
};

window.addEventListener("popstate", () => {
    router(location.pathname);
});


router(location.pathname);