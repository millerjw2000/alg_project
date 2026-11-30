CREATE table IF NOT EXISTS users (

    id VARCHAR(25) PRIMARY KEY,
    username VARCHAR(30) NOT NULL,
    password VARCHAR(255) NOT NULL

);

CREATE table if NOT EXISTS algs (

    id VARCHAR(25) PRIMARY KEY,
    user_id VARCHAR(25),
    creation_time TIMESTAMP,
    last_updated TIMESTAMP,
    name VARCHAR(25),
    desc VARCHAR(100),

    FOREIGN KEY (user_id) REFERENCES users(id)
    
);