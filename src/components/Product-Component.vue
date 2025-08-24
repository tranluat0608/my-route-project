<template>
    <div class="col-3 my-3">
    <div class="card">
      <img :src="product.image" class="card-img-top" alt="..." />
      <div class="card-body">
        <router-link :to="{ name: 'ProductDetail', params: { id } }">
          <h5 class="card-title">{{ product.name }}</h5>
        </router-link>
        <p class="card-text">
          ${{ product.price }}
          <br />
          <small>{{ product.description }}</small>
        </p>
        <button class="btn btn-primary btn-block" @click="addToCart(product)">
          Add To Cart
        </button>
      </div>
    </div>
  </div>
</template>

<script>
// để truyền dữ liệu componet cha sang con, và các con truyền thông báo
// đến các  component cha thông qua các, sự kiện
import cart from "../data/cart.js";
export default {
  props: ["product"],
  // data() {
  //   return {
  //     id: 1,
  //   };
  // },
  data() {
    return {
      id: this.product.id,
      cart: cart,
    };
  },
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

<style scoped>
.card{
  padding: 10px;
}
</style>