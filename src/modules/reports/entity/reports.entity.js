class ReportEntity {
    constructor(id, user_id, notification_id, title, message, is_read, related_id, related_type, created_at, updated_at) {
        this.id = id;
        this.user_id = user_id;
        this.notification_id = notification_id;
        this.title = title;
        this.message = message;
        this.is_read = is_read;
        this.related_id = related_id;
        this.related_type = related_type;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }
}

export { ReportEntity };
