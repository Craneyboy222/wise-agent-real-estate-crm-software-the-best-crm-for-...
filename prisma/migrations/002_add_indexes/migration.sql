/* Indexes migration */
CREATE INDEX idx_users_email ON Users(Email);
CREATE INDEX idx_contacts_email ON Contacts(Email);
CREATE INDEX idx_leads_status ON Leads(Status);
CREATE INDEX idx_tasks_status ON Tasks(Status);