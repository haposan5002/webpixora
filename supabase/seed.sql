-- Seed data for Pixora Studio

-- Insert admin user
INSERT INTO users (id, email, full_name, phone, role) VALUES 
('00000000-0000-0000-0000-000000000001', 'admin@pixorastudio.com', 'Admin Pixora', '+628123456789', 'admin');

-- Insert packages
INSERT INTO packages (name, description, price, photo_count, duration_hours) VALUES 
('Paket Sahabat', 'Paket hemat untuk foto produk dengan 6 foto profesional', 25000, 6, 2),
('Paket Hemat', 'Paket value untuk foto produk dengan 10 foto profesional', 35000, 10, 3);

-- Insert sample blog posts
INSERT INTO posts (title, slug, excerpt, content, author_id, status, published_at) VALUES 
('Tips Foto Produk yang Menarik', 'tips-foto-produk-yang-menarik', 'Pelajari cara menghasilkan foto produk yang menarik perhatian pelanggan', '# Tips Foto Produk yang Menarik\n\nFoto produk yang berkualitas adalah kunci untuk menarik pelanggan. Berikut adalah beberapa tips...', '00000000-0000-0000-0000-000000000001', 'published', NOW()),
('Tren Fotografi Produk 2024', 'tren-fotografi-produk-2024', 'Update tren terbaru dalam dunia fotografi produk', '# Tren Fotografi Produk 2024\n\nIndustri fotografi terus berkembang dengan tren-tren baru yang menarik...', '00000000-0000-0000-0000-000000000001', 'published', NOW());

-- Insert sample testimonials
INSERT INTO testimonials (customer_name, customer_email, rating, testimonial, is_featured, status) VALUES 
('Budi Santoso', 'budi@example.com', 5, 'Hasil foto produknya sangat bagus dan profesional. Highly recommended!', true, 'approved'),
('Siti Nurhaliza', 'siti@example.com', 5, 'Pelayanan ramah dan hasilnya sesuai ekspektasi. Harga terjangkau.', true, 'approved');

-- Insert sample notifications for admin
INSERT INTO notifications (user_id, title, message, type) VALUES 
('00000000-0000-0000-0000-000000000001', 'Selamat Datang', 'Selamat datang di dashboard Pixora Studio!', 'info'),
('00000000-0000-0000-0000-000000000001', 'Sistem Siap', 'Sistem pemesanan jasa foto telah siap digunakan.', 'success');