CREATE DATABASE IF NOT EXISTS moviemania_db;
USE moviemania_db;

CREATE TABLE IF NOT EXISTS movies (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  genre VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  poster_url VARCHAR(255) NOT NULL,
  rating DECIMAL(3,1) NOT NULL
);

INSERT INTO movies (title, genre, description, poster_url, rating) VALUES
('Inception', 'Sci-Fi', 'A thief enters dreams to plant an idea.', 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg', 8.8),
('The Dark Knight', 'Action', 'Batman faces the Joker in Gotham City.', 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', 9.0),
('La La Land', 'Musical', 'A jazz pianist falls for an aspiring actress.', 'https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg', 8.0),
('Interstellar', 'Adventure', 'Explorers travel through a wormhole to save humanity.', 'https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg', 8.6),
('Spirited Away', 'Animation', 'A girl navigates a world of spirits and gods.', 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg', 8.5);

