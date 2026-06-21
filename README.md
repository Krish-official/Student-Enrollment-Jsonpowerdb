# Student Enrollment Form

## Description

A form-based micro project using JsonPowerDB to store and manage student enrollment records.

## Features

* Save new student records
* Update existing student records
* Reset form data
* Auto-fetch records using Roll No
* Primary key validation
* Responsive UI using Bootstrap

## Input Fields

* Roll No (Primary Key)
* Full Name
* Class
* Birth Date
* Address
* Enrollment Date

## Benefits of JsonPowerDB

* Fast
* Serverless
* Schema-free
* Easy API integration
* High performance
* Low development time

## Project Setup

* Clone the repository
* Create a `config.js` file in the root folder
* Add your JsonPowerDB connection token inside it
* Run the project using Live Server

Example `config.js`:

var connToken = "YOUR_CONNECTION_TOKEN";

## Important Note

* `config.js` is added in `.gitignore` for security
* Use `config.example.js` as reference
* Add your own token before running the project

## Technologies Used

* HTML5
* Bootstrap 5
* JavaScript
* jQuery
* JsonPowerDB

## Release History

* v1.0 Initial Release
* Added Save, Update and Reset functionality
* Connected JsonPowerDB
* Added Bootstrap UI
