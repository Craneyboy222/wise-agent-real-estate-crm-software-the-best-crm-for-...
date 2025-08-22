import { query } from './database';

export const runMigrations = async () => {
  try {
    await query(`CREATE TABLE IF NOT EXISTS Users (
      UserID SERIAL PRIMARY KEY,
      Name VARCHAR(100),
      Email VARCHAR(100),
      PasswordHash VARCHAR(255)
    );`);
    await query(`CREATE TABLE IF NOT EXISTS Contacts (
      ContactID SERIAL PRIMARY KEY,
      UserID INT,
      Name VARCHAR(100),
      Email VARCHAR(100),
      Phone VARCHAR(15),
      FOREIGN KEY (UserID) REFERENCES Users(UserID)
    );`);
    await query(`CREATE TABLE IF NOT EXISTS Leads (
      LeadID SERIAL PRIMARY KEY,
      UserID INT,
      ContactID INT,
      Status VARCHAR(50),
      FOREIGN KEY (UserID) REFERENCES Users(UserID),
      FOREIGN KEY (ContactID) REFERENCES Contacts(ContactID)
    );`);
    await query(`CREATE TABLE IF NOT EXISTS Tasks (
      TaskID SERIAL PRIMARY KEY,
      UserID INT,
      Title VARCHAR(100),
      DueDate DATE,
      Status VARCHAR(50),
      FOREIGN KEY (UserID) REFERENCES Users(UserID)
    );`);
  } catch (err) {
    console.error('Migration error', err);
    throw err;
  }
};