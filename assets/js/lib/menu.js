// import des css spécifique à mon composant (un peu à la manière de React)
import '../../css/menu.css'
// exemple de menu mais peut être importé depuis une BDD (exemple boutique en ligne)
const menuContent = [
    { title: "Shirts", icon: "", subMenu: [{ title: "Skinny", icon: "Relaxed" }, { title: "Bootcut", icon: "" }, { title: "Straight", icon: "" }] },
    { title: "Dresses", icon: "", subMenu: [{ title: "Skinny", icon: "Relaxed" }, { title: "Bootcut", icon: "" }, { title: "Straight", icon: "" }] },
    { title: "Jeans", icon: "", subMenu: [{ title: "Skinny", icon: "Relaxed" }, { title: "Bootcut", icon: "" }, { title: "Straight", icon: "" }] },
    { title: "Jackets", icon: "", subMenu: [{ title: "Skinny", icon: "Relaxed" }, { title: "Bootcut", icon: "" }, { title: "Straight", icon: "" }] },
    { title: "Gymwear", icon: "", subMenu: [{ title: "Skinny", icon: "Relaxed" }, { title: "Bootcut", icon: "" }, { title: "Straight", icon: "" }] },
    { title: "Blazers", icon: "", subMenu: [{ title: "Skinny", icon: "Relaxed" }, { title: "Bootcut", icon: "" }, { title: "Straight", icon: "" }] },
    { title: "Shoes", icon: "", subMenu: [{ title: "Skinny", icon: "Relaxed" }, { title: "Bootcut", icon: "" }, { title: "Straight", icon: "" }] },
    { title: "Contact", icon: "", subMenu: [] },
    { title: "Newsletter", icon: "", subMenu: [] },
    { title: "Subscribe", icon: "", subMenu: [] }
]
const initMenu = () => {
    //je declare des elements HTML du DOM dont je vais avoir besoin
    const primaryMenu = document.getElementById("primary-menu");
    const burger = document.getElementById("subnavheader");

    // ensuite je crée toutes les fonctions qui me permettront de creer mes elements
    const createTitle = (item, node) => {
        const title = document.createElement("li");
        title.classList.add("menu-title")
        title.innerText = item.title;
        node.append(title);
        return title;
    }
    const createSubTitle = (item, node) => {
        const subTitle = document.createElement("li");
        subTitle.classList.add("menu-subtitle")
        subTitle.innerText = item.title;
        node.append(subTitle);
        return subTitle;
    }
    const createFrameTitle = (item, node) => {
        const frameTitle = document.createElement("ul");
        frameTitle.classList.add("frame-title")
        node.append(frameTitle);
        return frameTitle;
    }
    const addIcon = (type, node) => {
        const icon = document.createElement("i");
        icon.classList.add("fa-solid");
        icon.classList.add(type);//<i class="fa-solid fa-caret-down"></i>
        node.append(icon)
        return icon
    }
    // une fois toutes mes fonctions préparées je peux commencer la logique
    const menuParent = createFrameTitle(null, primaryMenu);
    menuContent.forEach((value, index) => {
        const titleParent = createTitle(value, menuParent);
        // condition detect submenu
        if (value.subMenu.length) {
            titleParent.addEventListener("click", () => {
                // condition de detection d'un sous-menu
                if (document.contains(document.querySelector(".subFrame" + index))) {
                    // destroy
                    document.querySelector(".subFrame" + index).remove()
                    // possibilité de remove all
                    document.querySelector(".iconMenu" + index).remove()
                } else {
                    // create icone§
                    const icon = addIcon("fa-caret-down", titleParent);
                    icon.classList.add("iconMenu"+index)
                    // create submenu
                    const subMenu = createFrameTitle(null, titleParent)
                    subMenu.classList.add("subFrame" + index)
                    value.subMenu.forEach((valuesub, index) => {
                        createSubTitle(valuesub, subMenu)
                    })
                }
            })
        }
    })
    // utilisation du classList toggle pour afficher/supprimer le menu mobile
    // ainsi que changement d'icone pour le burger plus besoin de checkbox
    burger.addEventListener("click", () => {
        console.log("burger")
        primaryMenu.classList.toggle("openMenu")
        primaryMenu.classList.toggle("closeMenu")
        document.querySelector("#subnavheader>i").classList.toggle("fa-xmark")
        document.querySelector("#subnavheader>i").classList.toggle("fa-bars")
    })
    // ou comment detecter l'orientation du telephone/mobile/desktop etc...
    window.addEventListener("resize", () => {
        if (window.innerWidth > window.innerHeight) {
            console.log("paysage");
            primaryMenu.classList.remove("closeMenu");
            primaryMenu.classList.add("openMenu");
        } else {
            console.log("portrait");
        }
    })
}
export { initMenu }
