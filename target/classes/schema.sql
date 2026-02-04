CREATE TABLE IF NOT EXISTS roles (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    address_line VARCHAR(255),
    city VARCHAR(80),
    state VARCHAR(80),
    pincode VARCHAR(10),
    role_id BIGINT NOT NULL,
    CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles (id)
);

CREATE TABLE IF NOT EXISTS donations (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    food_name VARCHAR(150) NOT NULL,
    quantity VARCHAR(100) NOT NULL,
    expiry_time DATETIME NOT NULL,
    pickup_address_line VARCHAR(255) NOT NULL,
    pickup_city VARCHAR(80),
    pickup_state VARCHAR(80),
    pickup_pincode VARCHAR(10),
    veg BIT NOT NULL,
    notes VARCHAR(500),
    status VARCHAR(20) NOT NULL,
    donor_id BIGINT NOT NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    CONSTRAINT fk_donations_donor FOREIGN KEY (donor_id) REFERENCES users (id)
);

CREATE TABLE IF NOT EXISTS donation_requests (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    donation_id BIGINT NOT NULL,
    ngo_id BIGINT NOT NULL,
    status VARCHAR(20) NOT NULL,
    requested_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    CONSTRAINT fk_dr_donation FOREIGN KEY (donation_id) REFERENCES donations (id),
    CONSTRAINT fk_dr_ngo FOREIGN KEY (ngo_id) REFERENCES users (id)
);

-- SAFE ROLE SEEDING
INSERT INTO roles (name)
SELECT 'DONOR' WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name='DONOR');

INSERT INTO roles (name)
SELECT 'NGO' WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name='NGO');

INSERT INTO roles (name)
SELECT 'ADMIN' WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name='ADMIN');
