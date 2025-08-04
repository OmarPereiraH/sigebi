<template>
  <div>
    
  </div>
</template>

<script>
export default {
  layout: "empty",
  data() {
    return {

    };
  },
  mounted() {
    this.loginWithMicrosoft();
  },
  methods: 
  {
    
    loginWithMicrosoft() {
      try {
        if (this.$auth.loggedIn){
          this.$router.push("/dashboard/home")
        }
        else
        {
          this.$auth.loginWith('aad');
        }
      } catch (error) {
        console.error('Error al iniciar sesión con Microsoft:', error);
      }
    },
  },

  head() {
    return {
      title: this.title
    }
  }
};
</script>

<style scoped></style>