import { createWebHistory, createRouter } from "vue-router";
import Home from "@/components/Home-comp.vue"
import About from "@/components/About-comp.vue"
import ProductDetail from "@/components/Product-comp.vue"
import Cart from "@/components/Cart-comp.vue";
import Event from "@/components/VentSote-comp.vue"
//  để ra mảng chưa các đường link điều hướng
const routes = [
    {
        path: "/",
        name: "Home",
        component: Home,
    },
    // những trang không là trang chủ thì\ tên
    {
        path: "/about",
        name: "About",
        component: About,
    },
    {
        path: "/product/:id",
        name: "ProductDetail",
        component: ProductDetail,
    },
    {
        path: "/cart",
        name: "Cart",
        component: Cart,
    },
    {
        path: "/event",
        name: "Event",
        component: Event,
    },

];
// tạo ra đối tượng
const router = createRouter({
    history: createWebHistory(),
    routes,
});
// tạo ra thì phải export
export default router;