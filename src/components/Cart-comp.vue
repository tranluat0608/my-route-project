<template>
  <div class="modal-content">
    <table style="width: 100%" class="text-center table" border="1">
      <tr>
        <th>HÌNH</th>
        <th>SẢN PHẨM</th>
        <th>Đơn giá</th>
        <th>Số lượng</th>
        <th>Tiền</th>
        <th></th>
      </tr>
      <!-- dùng v-for thể hiện giỏ hàng -->
      <thead>
        <tr v-for="item in cart" :key="item.id">
        <td><img :src="item.image" style="height: 100px; width: 100px" /></td>
        <td class="align-middle">{{ item.name }}</td>
        <td class="align-middle">{{ item.price }}</td>
        <!-- <td class="align-middle">{{ item.quanlity }}</td> -->
        <td class="align-middle">
          <a href="#" class="btn btn-primary" @click="congCart(item)">+</a>
          {{ item.quanlity }}
          <a href="#" class="btn btn-primary" @click="truCart(item, index)"
            >-</a
          >
        </td>
        <td class="align-middle">
          {{ (item.total = item.price * item.quanlity) }}
        </td>
        <td class="align-middle">
          <button class="btn btn-danger" @click="remove(index)">
            Remove 1
          </button>
        </td>
      </tr>
      </thead>
      <tr>
        <th></th>
        <th></th>
        <th>Tổng tiền</th>
        <th>{{ itemcount }}</th>
        <th>
          {{ tinhtong }}
        </th>
        <th>
          <button class="btn btn-danger" @click="removeAll(index)">
            Xóa hết : !
          </button>
        </th>
      </tr>
    </table>
  </div>
</template>

<script>
import cart from "../data/cart.js";
export default {
  data() {
    return {
      cart: cart,
      tongtien: 0,
    };
  },
  methods: {
    remove(index) {
      this.cart.splice(index, 1);
    },
    removeAll() {
      this.cart = [];
      // this.cart.splice(index);
    },
    congCart(item) {
      this.cart.forEach((element) => {
        if (element.id == item.id) {
          element.quanlity++;
        }
      });
      this.tinhtong;
    },
    truCart(item, index) {
      this.cart.forEach((element) => {
        if (element.id == item.id) {
          element.quanlity -= 1;
          if (element.quanlity == 0) {
            this.cart.splice(index, 1);
          }
        }
      });
    },
  },
  computed: {
    tinhtong() {
      var tongtien = 0;
      for (const i of this.cart) {
        tongtien += i.total;
      }
      return tongtien;
    },
    itemcount() {
      var tong = 0;
      for (var i = 0; i < this.cart.length; i++) {
        tong += this.cart[i].quanlity;
      }
      return tong;
    },
  },
};
</script>

<style>
</style>