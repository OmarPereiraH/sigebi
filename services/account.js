let server = process.env.backendSiscom;
let webSocket = process.env.webSocketSiscom;

const urls = {
    notification: {
        getMyNotifications: `${server}api/siscom/notification`,
        readNotification: (id) => `${server}api/siscom/notification/read-notification/${id}`,
        readAllNotification: `${server}api/siscom/notification/read-all-notification`,
        
        connect: (userId) => `${webSocket}ws/notification/${userId}`,
    },
}

export default urls;