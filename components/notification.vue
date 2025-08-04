<template>
  <div>
    <v-menu v-model="menu" :close-on-content-click="true" :nudge-width="350" offset-y rounded>
      <template v-slot:activator="{ on, attrs }">
        <v-btn icon small v-bind="attrs" v-on="on">
          <v-badge color="primary" :content="notifications.length" :value="notifications.length" bordered overlap>
            <v-icon>mdi-bell</v-icon>
          </v-badge>
        </v-btn>
      </template>

      <v-card>
        <v-card-title>
          <h3>
            {{ $t('admin.notification.title') }}
          </h3>

          <v-spacer></v-spacer>

          <v-btn small plain color="error" @click="readAllNotification()">
            {{ $t('admin.notification.property.readall') }}
          </v-btn>
        </v-card-title>

        <v-divider></v-divider>

        <v-virtual-scroll :items="notifications" :item-height="50" :height="600">
          <template v-slot:default="{ item }">
            <v-list-item :to="localePath(item.path)" @click="readNotification(item)">
              <v-list-item-avatar>
                <v-avatar :color="item.color" size="56" class="white--text">
                </v-avatar>
              </v-list-item-avatar>

              <v-list-item-content>{{ item.content }}</v-list-item-content>
            </v-list-item>
          </template>
        </v-virtual-scroll>
      </v-card>
    </v-menu>
  </div>
</template>

<script>
import accountServices from "@/services/account";

export default {
  data() {
    return {
      menu: false,
      notifications: [],
    };
  },
  mounted() {
    this.getMyNotifications();
    // this.connectWebSocket();
  },
  methods: {
    async getMyNotifications() {
      let url = accountServices.notification.getMyNotifications;
      
      this.$axios.get(url)
        .then((response) => {
          this.notifications = response.data;
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
    },
    connectWebSocket() {
      const userId = this.$auth?.user?.email;
      let url = accountServices.notification.connect(userId);
      this.webSocket = new WebSocket(url);

      this.webSocket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        
        this.notifications.push({
          id: data.Id,
          userId: data.UserId,
          content: data.Content,
          color: data.Color,
          path: data.Path,
        });

        this.$awn.info(data.Content)
      };

      this.webSocket.onclose = () => {
        setTimeout(this.connectWebSocket, 5000);
      };
    },
    readNotification(item) {
      let url = accountServices.notification.readNotification(item.id);

      this.$axios.post(url)
        .then((response) => {
          const index = this.notifications.findIndex(notification => notification.id === item.id);

          this.notifications.splice(index, 1);
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
    },
    readAllNotification() {
      let url = accountServices.notification.readAllNotification;

      this.$axios.post(url)
        .then((response) => {
          this.notifications = [];
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
    },
  },
  beforeDestroy() {
    if (this.webSocket) {
      this.webSocket.close();
    }
  }
};
</script>
