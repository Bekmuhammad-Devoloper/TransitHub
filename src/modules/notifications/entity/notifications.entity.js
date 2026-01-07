class NotificationEntity {
    constructor(id, user_id, message, title, notification_type, is_read, related_id, related_type, created_at, updated_at) {
        this.id = id;
        this.user_id = user_id;
        this.message = message;
        this.title = title;
        this.notification_type = notification_type;
        this.is_read = is_read;
        this.related_id = related_id;
        this.related_type = related_type;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }
}

export { NotificationEntity };
