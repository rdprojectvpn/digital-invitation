-- Hanya jika schema.sql versi lama sudah pernah dijalankan
alter table invitations drop constraint invitations_template_id_check;
alter table invitations add constraint invitations_template_id_check check (template_id between 1 and 2000);
