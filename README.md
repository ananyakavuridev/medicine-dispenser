# Smart Medicine Dispenser System (IoT Based)

## Overview
This project is an IoT-based Smart Medicine Dispenser System designed to help users schedule medicines and ensure timely dispensing.

The system consists of:
- A web-based scheduling interface
- Firebase cloud database
- esp32-controlled servo and motor system

The website allows users to schedule medicine times, which are stored in Firebase. The esp32 retrieves this data and activates motors and servos to dispense medicines automatically at the scheduled time.



## System Architecture
User → Website → Firebase → esp32 → Motors/Servo → Medicine Dispensing

1. User schedules medicine using the website.
2. Data is stored in Firebase.
3. Arduino reads scheduled times from Firebase.
4. At the correct time:
   - Servo motor rotates
   - Medicine is dispensed
   - System resets for next cycle



## Features

### Web Interface
- Add medicine name
- Set medicine frequency
- Schedule dispensing times
- Store data in Firebase
- Simple and user-friendly UI

### Hardware System
- esp32-based controller
- Servo motor for dispensing
- Motor mechanism for movement
- Real-time data retrieval from Firebase

### Cloud Integration
- Firebase database storage
- Real-time syncing
- Remote scheduling capability



## Technologies Used

### Software
- HTML
- CSS
- JavaScript
- Firebase Realtime Database

### Hardware
- esp32
- Servo Motor
- DC Motors
- L293D Motor driver
- Batteries
