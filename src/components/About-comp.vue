<template>
  <div>
    <h1>Trang About</h1>
    <div id="my-text">this is my text: {{ count }}</div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      msg: "Hello",
      count: 0,
    };
  },
  // được khởi tạo cùng với Vue, Event ko có kích hoạt
  beforeCreate() {
    console.log("=========use beforeCreate=========");
    console.log(this.msg);
  },
  // được khởi tạo cùng với Vue và data, Event được kích hoạt
  created() {
    console.log("=========use created=========");
    console.log(this.msg);
    setInterval(() => {
      this.count++;
    }, 1000);
  },
  // beforeMount(){
  //   console.log(document.getElementById('my-text').innerHTML)
  // }
  mounted() {
    console.log("=============user mouted=======");
    console.log(document.getElementById("my-text").innerHTML);
  },
  beforeUpdate() {
    console.log("=============user beforeUpdate=======");
    console.log(this.count);
  },
  updated() {
    console.log("=============user updated=======");
    console.log(this.count);
  },
};
</script>

<style>
</style>