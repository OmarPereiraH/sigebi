<template>
    <!-- <img :src="require('@/assets/img/icon.png')" :height="height" :width="width"></img> -->
    <img :src="require('@/assets/img/logo.png')" :height="height" :width="width"></img>
</template>

<script>
export default {
  props: {
    width: {
      type: Number,
      default: 50
    },
    height: {
      type: Number,
      default: 50
    }
  },
};
</script>