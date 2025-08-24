<template>
  <!-- <div> -->
  <h1>Trang Home</h1>
  <!-- <router-link :to="`/product/${id}`">Click Me</router-link>
  </div> -->
  <!-- sự kiện -->
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-3 box-product">
        <input
          type="text"
          class="form-control"
          v-model="seach"
          placeholder="Tìm kiếm"
        />
      </div>
    </div>
  </div>
  <br />
  <router-link to="/cart">Giỏ Hàng</router-link>
  <div class="container">
    <div class="row">
      <Product v-for="item in filtername" :key="item.id" :product="item" />
    </div>
  </div>
</template>

<script>
import items from "../data/items";
import Product from "./Product-Component.vue";
export default {
  components: {
    Product,
  },
  // data() {
  //   return {

  //     id: 1,
  //   };
  // },
  data() {
    return {
      products: items,
      seach: null,
    };
  },
  computed: {
    filtername() {
      if (this.seach == null) {
        return this.products;
      } else {
        if (this.seach) {
          return this.products.filter((item) => {
            return this.seach
              .toUpperCase()
              .split("")
              .every((v) => item.name.toUpperCase().includes(v));
          });
        } else {
          return this.products;
        }
      }
    },
  },
};
</script>

<style scoped>
.box-product {
  display: block;
}
</style>