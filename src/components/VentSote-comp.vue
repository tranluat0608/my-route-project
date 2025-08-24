<template>
  <h1>Hiển thị Sote</h1>
  <!-- =======================mapState============================ -->
  <p>{{ count }}</p>
  <p>{{ abc }}</p>
  <p>{{ user.name }}</p>
  <!-- ========================================== -->
  <!-- <p>{{ todoTrue }}</p> -->
  <!-- <p>{{ todoId }}</p> -->
  <!-- <p>số: {{todocount}}</p> -->
  <!-- ============mapGetters===================== -->
  <p>{{ doneTodo }}</p>
  <p>id: {{ doneTodoId(4) }}</p>
  <p>số: {{ doneTodoCount }}</p>
  <!-- =======================mapMutations========================= -->
  <button @click="incrementcount">Click me</button>
  <button @click="incrementcountId">Click tham so</button>
  <button @click="INCREMENT_COUNT">Click me</button>
  <button @click="INCREMENT_COUNTID(5)">Click co tham so</button>
  <!-- ========================mapActions============================ -->
  <button @click="incrementcount">Click me action</button>
  <button @click="increment">Click mapAction</button>
</template>

<script>
import { mapState, mapGetters, mapMutations, mapActions } from "vuex";
export default {
  computed: {
    ...mapState(["count", "user"]),
    // count() {
    //   return this.$store.state.count
    // },
    abc() {
      return this.$store.state.ten;
    },
    // user(){
    //   return this.$store.state.user.name
    // }
    // todoTrue() {
    //   return this.$store.getters.doneTodo;
    // },
    // todoId(){
    //   return this.$store.getters.doneTodoId(4)
    // },
    // todocount(){
    //   return this.$store.getters.doneTodoCount
    // },
    ...mapGetters(["doneTodo", "doneTodoId", "doneTodoCount"]),
  },
  methods: {
    incrementcount() {
      this.$store.commit("INCREMENT_COUNT");
    },
    incrementcountId() {
      this.$store.commit("INCREMENT_COUNTID", 4);
    },
    ...mapMutations(["INCREMENT_COUNT", "INCREMENT_COUNTID"]),
    // dung action
    // incrementcount() {
    //   this.$store.dispatch("increment");
    // },
    ...mapActions(["increment"]),
  },
};
</script>

<style>
</style>
// methos ngươidungtacdong
// computedla


một component bao gồm
 template: dùng thiết kế
 script: là javascript: bao gồm data, methods, computed
 style: css

 phương thức là hàm được khai báo trong action hoặc getter, mustation