-- Create the database
CREATE DATABASE vrent_db;
USE vrent_db;

-- Table for Users
CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    priority_level INT DEFAULT 1 -- 1 for Standard, 2 for VIP
);

-- Table for Vehicles
CREATE TABLE Vehicles (
    car_id INT AUTO_INCREMENT PRIMARY KEY,
    model_name VARCHAR(100) NOT NULL,
    status ENUM('available', 'rented') DEFAULT 'available'
);

-- Insert some test data
INSERT INTO Vehicles (model_name, status) VALUES ('Honda Civic', 'rented');
INSERT INTO Vehicles (model_name, status) VALUES ('Ford Mustang', 'available');