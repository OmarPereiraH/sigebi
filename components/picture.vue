<template>
	<v-flex mb-2 mt-2>
		<v-avatar size="150" color="grey" id="v-step-2">

			<v-img v-if="photo != null" :src="photo"></v-img>
		</v-avatar>
	</v-flex>
</template>
  
<script>
import axios from "axios";

export default {
	data: function () {
		return {
			photo: null,
		};
	},
	mounted() {
		this.getProfilePhoto()
	},
	methods: {
		getProfilePhoto() {
			let config = {
				url: "https://graph.microsoft.com/v1.0/me/photo/$value",
				method: "GET",
				responseType: "blob",
				headers: {
					Authorization: localStorage.getItem("auth._token.aad")
				},
			};

			axios(config)
				.then((response) => {
					let reader = new FileReader();
					reader.readAsDataURL(response.data);

					reader.onload = () => {
						this.photo = reader.result;
					};
				})
				.catch((error) => {
					console.log("Microsoft photo function error: " + error);
				})
				.finally(() => (this.user_loading = false));
		}
	}
}
</script>