/* Indexes migration */

CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_beaches_location ON Beaches USING GIST(location);
CREATE INDEX idx_sunbeds_beach_id ON SunBeds(beach_id);
CREATE INDEX idx_bookings_user_id ON Bookings(user_id);
CREATE INDEX idx_reviews_beach_id ON Reviews(beach_id);