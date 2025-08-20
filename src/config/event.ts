/* Event configuration */
export const EVENT_CONFIG = {
  userRegistered: 'USER_REGISTERED',
  bookingCreated: 'BOOKING_CREATED',
  bookingCancelled: 'BOOKING_CANCELLED',
  reviewSubmitted: 'REVIEW_SUBMITTED',
  notifications: {
    bookingConfirmation: {
      type: 'email',
      templateId: 'confirmation_email_template'
    },
    bookingReminder: {
      type: 'push',
      timeBeforeEvent: 3600 // 1 hour before
    }
  }
};