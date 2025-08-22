/* Constraints migration */
ALTER TABLE Contacts ADD CONSTRAINT chk_contacts_email CHECK (Email ~* '^\\S+@\\S+\\.\\S+$');
ALTER TABLE Users ADD CONSTRAINT chk_users_email CHECK (Email ~* '^\\S+@\\S+\\.\\S+$');
ALTER TABLE Leads ADD CONSTRAINT chk_leads_status CHECK (Status IN ('New', 'Contacted', 'Qualified', 'Lost'));
ALTER TABLE Tasks ADD CONSTRAINT chk_tasks_status CHECK (Status IN ('Pending', 'Completed', 'Overdue'));