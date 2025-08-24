<template>
  <div>
    <h1>Chi tiết sản phẩm{{ id }}</h1>
   <div class="row justify-content-center">
     <div class="col-8">
      <div class="card">
        <img :src="product.image" class="card-img-top" alt="..." />
        <div class="card-body">
          <h5 class="card-title">{{ product.name }}</h5>
          <p class="card-text">
            ${{ product.price }}
            <br />
            <small>{{ product.description }}</small>
          </p>  
          <button class="btn btn-primary btn-block" @click="addToCart(product)">Add To Cart</button>
        </div>
      </div>
    </div>
   </div>
  </div>
</template>

<script>
// im items data
// import { computed } from "vue";
// import { useRoute } from "vue-router";
import cart from "../data/cart.js";
import items from "@/data/items";
export default {
  // setup() {
  //   const route = useRoute();
  //   const id = computed(() => route.params.id);
  //   return {
  //     id,
  //   };
  // },
  data() {
      return {
        product: {},
        cart:cart
      };
    },
  // dữ liệu luôn được load về trước component
  mounted() {
    let id = this.$route.params.id;
    // dò trong dữ liệu
    this.product=items.find(item=>item.id==id)
  },
  // phuong thu do, id nay giong id trong items ko neu co hien thi
   methods: {
    addToCart(item) {
      var flag = false;
      // ban đầu rỗng tức là chưa có gắn
      if (this.cart.length == 0) {
        flag = false;
      } else {
        // gio hàng có hàn
        for (var i = 0; i < this.cart.length; i++) {
          if (this.cart[i].id == item.id) {
            flag = true;
          }
        }
      }
      if (flag == false) {
        this.cart.push(item);
      } else {
        for ( i = 0; i < this.cart.length; i++) {
          if (this.cart[i].id == item.id) {
            this.cart[i].quanlity++;
          }
        }
      }
      console.log(cart);
    },
  },
};
</script>

<style>
</style>