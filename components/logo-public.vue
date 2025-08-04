<template>
    <img :src="require('@/assets/img/logo-gto-200.png')" :height="height" :width="width"></img>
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