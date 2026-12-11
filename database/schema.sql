CREATE DATABASE IF NOT EXISTS biocheck CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE biocheck;

CREATE TABLE IF NOT EXISTS users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(40)  NOT NULL UNIQUE,
  email         VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS quiz_results (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id      INT UNSIGNED NOT NULL,
  client_id    VARCHAR(20)  NOT NULL,
  total        TINYINT UNSIGNED NOT NULL,
  correct      TINYINT UNSIGNED NOT NULL,
  percent      TINYINT UNSIGNED NOT NULL,
  duration_sec SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  cats         TEXT,
  created_at   DATETIME NOT NULL,
  UNIQUE KEY uq_user_client (user_id, client_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS category_stats (
  user_id  INT UNSIGNED NOT NULL,
  category VARCHAR(20)  NOT NULL,
  correct  INT UNSIGNED NOT NULL DEFAULT 0,
  wrong    INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, category),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS completed_topics (
  user_id      INT UNSIGNED NOT NULL,
  topic_id     VARCHAR(40)  NOT NULL,
  completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, topic_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS favorites (
  user_id  INT UNSIGNED NOT NULL,
  organ_id VARCHAR(40)  NOT NULL,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, organ_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS viewed_organs (
  user_id  INT UNSIGNED NOT NULL,
  organ_id VARCHAR(40)  NOT NULL,
  PRIMARY KEY (user_id, organ_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS badges (
  user_id   INT UNSIGNED NOT NULL,
  badge_id  VARCHAR(40)  NOT NULL,
  earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, badge_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS activity_days (
  user_id INT UNSIGNED NOT NULL,
  day     DATE NOT NULL,
  PRIMARY KEY (user_id, day),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS questions (
  id        INT UNSIGNED PRIMARY KEY,
  kategori  VARCHAR(20) NOT NULL,
  soru      TEXT NOT NULL,
  secenek_a TEXT NOT NULL,
  secenek_b TEXT NOT NULL,
  secenek_c TEXT NOT NULL,
  secenek_d TEXT NOT NULL,
  dogru     TINYINT UNSIGNED NOT NULL COMMENT '0=A, 1=B, 2=C, 3=D',
  aciklama  TEXT,
  INDEX idx_kategori (kategori)
) ENGINE=InnoDB;
