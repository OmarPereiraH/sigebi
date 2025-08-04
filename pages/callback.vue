<template>
	<v-container fill-height fluid>
		<v-row align="center" justify="center">
			<v-col align="center">
				<span> Redireccionando... </span>
			</v-col>
		</v-row>
	</v-container>
</template>


<script>
																			
export default {
	name: "IndexPage",
	layout: "empty",
	components: {

	},
	data() {
		return {

		};
	},
	mounted() {
		this.checkAuthentication();
	},
	methods: {
		
		async checkAuthentication() {
			await this.$auth.fetchUser();
			const user = this.$auth.user;

			if (user == null) {
				this.$router.push('/login');
			}

			this.redirect();
		},	
		
		redirect() {
			const requestedPage = localStorage.getItem('auth.redirect');

			if (requestedPage) {
				localStorage.removeItem('auth.redirect');
					
				this.$router.push(requestedPage);
			} else {
				this.$router.push('/dashboard/home');
			}
		}
	},
	computed: {},
	head() { },
};
</script> 
