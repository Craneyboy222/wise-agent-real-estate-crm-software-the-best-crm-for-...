import { query } from './database';

export const seedDatabase = async () => {
  try {
    await query(`INSERT INTO Users (Name, Email, PasswordHash) VALUES
      ('John Doe', 'john.doe@example.com', 'hashedpassword1'),
      ('Jane Smith', 'jane.smith@example.com', 'hashedpassword2');`);
    await query(`INSERT INTO Contacts (UserID, Name, Email, Phone) VALUES
      (1, 'Alice Johnson', 'alice.johnson@example.com', '123-456-7890'),
      (2, 'Bob Brown', 'bob.brown@example.com', '098-765-4321');`);
    await query(`INSERT INTO Leads (UserID, ContactID, Status) VALUES
      (1, 1, 'New'),
      (2, 2, 'Contacted');`);
    await query(`INSERT INTO Tasks (UserID, Title, DueDate, Status) VALUES
      (1, 'Follow up with Alice', '2023-11-01', 'Pending'),
      (2, 'Prepare presentation for Bob', '2023-11-02', 'Completed');`);
  } catch (err) {
    console.error('Seeding error', err);
    throw err;
  }
};